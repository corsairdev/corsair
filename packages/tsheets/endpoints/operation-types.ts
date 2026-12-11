// Generated from the public QuickBooks Time API reference (https://tsheetsteam.github.io/api_docs/,
// fetched 2026-12-11); tsheets-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TsheetsJsonValue =
	| null
	| boolean
	| number
	| string
	| TsheetsJsonValue[]
	| { [key: string]: TsheetsJsonValue | undefined };

export const TSHEETS_OPERATION_IDS = [
	'currentUser.get',
	'customFieldItemFilters.create',
	'customFieldItemFilters.list',
	'customFieldItemFilters.update',
	'customFieldItemJobcodeFilters.list',
	'customFieldItemUserFilters.list',
	'customFieldItems.create',
	'customFieldItems.list',
	'customFieldItems.update',
	'customFields.create',
	'customFields.list',
	'customFields.update',
	'deletedTimesheets.list',
	'effectiveSettings.list',
	'estimateItems.create',
	'estimateItems.list',
	'estimateItems.update',
	'estimates.create',
	'estimates.list',
	'estimates.update',
	'files.delete',
	'files.list',
	'files.update',
	'geofenceConfigs.list',
	'groups.create',
	'groups.list',
	'groups.update',
	'invitations.create',
	'jobcodeAssignments.create',
	'jobcodeAssignments.delete',
	'jobcodeAssignments.list',
	'jobcodes.create',
	'jobcodes.list',
	'jobcodes.update',
	'lastModified.list',
	'locationMaps.list',
	'locations.create',
	'locations.list',
	'locations.update',
	'managedClients.list',
	'notifications.create',
	'notifications.delete',
	'notifications.list',
	'projectActivities.list',
	'projectActivityReadTimes.create',
	'projectActivityReadTimes.list',
	'projectActivityReadTimes.update',
	'projectActivityReplies.create',
	'projectActivityReplies.list',
	'projectActivityReplies.update',
	'projectNotes.create',
	'projectNotes.list',
	'projectNotes.update',
	'projects.create',
	'projects.list',
	'projects.update',
	'reminders.create',
	'reminders.list',
	'reminders.update',
	'reports.currentTotals',
	'reports.payroll',
	'reports.payrollByJobcode',
	'reports.project',
	'reports.projectEstimate',
	'reports.projectEstimateDetail',
	'scheduleCalendars.list',
	'scheduleEvents.create',
	'scheduleEvents.list',
	'scheduleEvents.update',
	'timeOffRequestEntries.create',
	'timeOffRequestEntries.list',
	'timeOffRequestEntries.update',
	'timeOffRequests.create',
	'timeOffRequests.list',
	'timeOffRequests.update',
	'timesheets.create',
	'timesheets.delete',
	'timesheets.list',
	'timesheets.update',
	'users.create',
	'users.list',
	'users.update',
] as const;

export type TsheetsOperationId = (typeof TSHEETS_OPERATION_IDS)[number];

export type TsheetsOperationInputs = {
	'currentUser.get': Record<string, never>;
	'customFieldItemFilters.create': {
		data: Array<{
			/** The id of the customfield this filter to belong to. */
			customfield_id: number;
			/** The id of the customfielditem this filter to belong to. */
			customfielditem_id: number;
			/** Entity type this filter relates to. Together with `applies_to_id`, determines what this filtered item relates to. The possible values are: 'jobcodes', 'users', or 'groups'. For example: If this value was 'jobcodes' then the `applies_to_id` value would indicate which jobcode this filter referred… */
			applies_to?: string;
			/** The jobcode, user, or group that this filter relates to. Together with `applies_to`, determines what this filtered item relates to. For example: If the value of the `applies_to field` was 'jobcodes' this value would indicate which jobcode this filter referred to. If requested, the supplemental… */
			applies_to_id?: number;
			/** true or false. If false, this `customfielditem_filter` is considered archived or deleted. */
			active?: boolean;
		}>;
	};
	'customFieldItemFilters.list': {
		/** Limits the returned filters to only those for the specified jobcode_id. */
		jobcode_id?: number;
		/** Limits the returned filters to only those for the specified `user_id`. You can also include items for this user's group automatically if you include the 'include_user_group' parameter. */
		user_id?: number;
		/** Limits the returned filters to only those for the specified `group_id`. */
		group_id?: number;
		/** _true_ or _false_. If a `user_id` is supplied, will return filters for that user's group as well. */
		include_user_group?: boolean;
		/** _true_ or _false_. If a `user_id` is supplied, will additionally return jobcode filters. */
		include_jobcode_filters?: boolean;
		/** Comma separated list of one or more `customfielditem_filter` ids you'd like to filter on. Only `customfielditem_filters` with an id set to one of these values will be returned. If omitted, all `customfielditem_fields` matching other specified filters are returned. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. If a `customfielditem_filter` is inactive, it can be safely ignored. */
		active?: 'yes' | 'no' | 'both';
		/** Only `customfielditem_filters` modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only `customfielditem_filters` modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'customFieldItemFilters.update': {
		data: Array<{
			/** Id for the customfield that this filter belongs to. */
			customfield_id?: number;
			/** Id for the customfielditem that this filter belongs to. */
			customfielditem_id?: number;
			/** Entity type this filter relates to. Together with `applies_to_id`, determines what this filtered item relates to. The possible values are: 'jobcodes', 'users', or 'groups'. For example: If this value was 'jobcodes' then the `applies_to_id` value would indicate which jobcode this filter referred… */
			applies_to?: string;
			/** The jobcode, user, or group that this filter relates to. Together with `applies_to`, determines what this filtered item relates to. For example: If the value of the `applies_to field` was 'jobcodes' this value would indicate which jobcode this filter referred to. If requested, the supplemental… */
			applies_to_id?: number;
			/** true or false. If false, this `customfielditem_filter` is considered archived or deleted. */
			active?: boolean;
			/** Id of the customfielditemfilter. */
			id: number;
		}>;
	};
	'customFieldItemJobcodeFilters.list': {
		/** Comma separated list of one or more `jobcode` ids you'd like to filter on. */
		jobcode_ids?: Array<number>;
		/** Only customfielditem filters modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only customfielditem filters modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'customFieldItemUserFilters.list': {
		/** Limits the returned filters to only those for the specified `user_id`. You can also include items for this user's group automatically if you include the `include_user_group` parameter. */
		user_id?: number;
		/** Limits the returned filters to only those for the specified `group_id`. */
		group_id?: number;
		/** _true_ or _false_. If a `user_id` is supplied, will return filters for that user's group as well. */
		include_user_group?: boolean;
		/** Only customfielditem filters modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only customfielditem filters modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'customFieldItems.create': {
		data: Array<{
			/** Name of the customfielditem. */
			name: string;
			/** This is a short alias that is associated with the customfielditem. It may only consist of letters and numbers. _Note: Custom Field Item short_code values must be unique for each TSheets account._ */
			short_code?: string;
			/** _true_ or _false_. If _false_, the customfielditem is considered archived. */
			active?: boolean;
			/** The id of the customfield you want this item to belong to. */
			customfield_id: number;
		}>;
	};
	'customFieldItems.list': {
		/** Id of the custom field whose items you'd like to list. */
		customfield_id: number;
		/** Comma separated list of one or more customfielditem ids you'd like to filter on. Only customfielditems with an `id` set to one of these values will be returned. If omitted, all customfielditems matching other specified filters are returned. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. If a customfielditem is active, it is available for selection during time entry. */
		active?: 'yes' | 'no' | 'both';
		/** * will be interpreted as a wild card. Starts matching from the beginning of the string. */
		name?: string;
		/** Only customfielditems modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only customfielditems modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'customFieldItems.update': {
		data: Array<{
			/** Name of the customfielditem. */
			name?: string;
			/** This is a short alias that is associated with the customfielditem. It may only consist of letters and numbers. _Note: Custom Field Item short_code values must be unique for each TSheets account._ */
			short_code?: string;
			/** _true_ or _false_. If _false_, the customfielditem is considered archived. */
			active?: boolean;
			/** Id of the customfielditem. */
			id: number;
			customfield_id?: number;
		}>;
	};
	'customFields.create': {
		data: Array<{
			/** Default: `true`. If false, this `customfield` is considered archived and will not be visible or usable. */
			active?: boolean;
			/** The name of this customfield. */
			name: string;
			/** Default: `""` (none). This is a shortened code or alias that is associated with the customfield. It may only consist of letters and numbers. If not provided, an alias will be auto-generated. */
			short_code?: string;
			/** Default: `false`. Declares whether this customfield should be shown on timesheets regardless of the jobcode chosen. If false, it will only appear when the chosen jobcode for a timesheet has been associated with this field. */
			show_to_all?: boolean;
			/** Default: `false`. If true, a non-null value must be selected for this customfield when it appears on a timesheet. */
			required?: boolean;
			/** Default: `timesheet`. Allowed values: 'timesheet'. Specify that this `customfield` should appear on timesheets (additional customfield types may be supported in the future). */
			applies_to: string;
			/** Allowed values: 'managed-list', 'free-form'. A managed-list customfield is intended to be displayed as a dropdown list, where each 'option' is a customfielditem. A 'free-form' customfield supports text entry and does not require a collection of customfielditems to accompany it. */
			type: string;
		}>;
	};
	'customFields.list': {
		/** Comma separated list of one or more customfield ids you'd like to filter on. Only customfields with an id set to one of these values will be returned. If omitted, all customfields matching other specified filters are returned. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** 'timesheet', 'user', 'jobcode', or 'all'. Default is 'timesheet'. */
		applies_to?: 'timesheet' | 'user' | 'jobcode' | 'all';
		/** 'managed-list', 'free-form', or 'both'. Default is 'both'. */
		value_type?: string;
		/** Only customfields modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only customfields modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'customFields.update': {
		data: Array<{
			/** _true_ or _false_. If _true_, this custom field is active. If _false_, this custom field is archived. */
			active?: boolean;
			/** Name of the customfield. */
			name?: string;
			/** This is a shortened code or alias that is associated with the customfield. It may only consist of letters and numbers. */
			short_code?: string;
			/** Declares whether this customfield should be shown on timesheets regardless of the jobcode chosen. If false, it will only appear when the chosen jobcode for a timesheet has been associated with this field. This field can only be set to false if the custom field is of type 'timesheet'. */
			show_to_all?: boolean;
			/** _true_ or _false_. Indicates whether a value for this customfield is required on a timesheet */
			required?: boolean;
			/** 'timesheet' or 'user' or 'jobcode'. Indicates what type of object this customfield applies to. */
			applies_to?: 'timesheet' | 'user' | 'jobcode';
			/** Id of the customfield. */
			id: number;
		}>;
	};
	'deletedTimesheets.list': {
		/** `YYYY-MM-DD` formatted date. Beginning date for the report data (based off the date the timesheets were created for). */
		start_date?: string;
		/** `YYYY-MM-DD` formatted date. Ending date for the report data (based off the date the timesheets were created for). */
		end_date?: string;
		/** Timesheet ids. This can be a single id, an array of ids, or a comma-separated string of ids. '' by default. */
		ids?: Array<number>;
		/** Only timesheets deleted since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** Only timesheets deleted before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** This can be a single id, an array of ids, or a comma-separated string of ids. If present, only timesheets associated with the specified group(s) will be returned. '' by default. */
		group_ids?: Array<number>;
		/** This can be a single id, an array of ids, or a comma-separated string of ids. If present, only timesheets associated with the specified user(s) will be returned. '' by default. */
		user_ids?: Array<number>;
		/** If present, only timesheets associated with the specified username will be returned. Overrides `user_ids` and `group_ids`. '' by default. */
		username?: string;
		/** This can be a single id, an array of ids, or a comma-separated string of ids. If present, only timesheets recorded against the specified jobcode(s) and any children will be returned. '' by default. */
		jobcode_ids?: Array<number>;
		/** 'regular', 'pto', 'paid_break', 'unpaid_break', or 'all'. Default is 'all'. Only timesheets linked to a jobcode of the given type are returned. */
		jobcode_type?: 'regular' | 'pto' | 'paid_break' | 'unpaid_break' | 'all';
		/** 'manual', 'regular', or 'both'. 'both' is the default. */
		type?: 'manual' | 'regular' | 'both';
		/** 'fname', 'lname', 'username', or 'date'. 'date' is the default. All are secondarily sorted by 'date', unless 'date' is the choice, in which case 'date' is the only field the timesheets are sorted by. */
		order_results_by?: 'fname' | 'lname' | 'username' | 'date';
		/** 1 or 0. If set to 1, then results are returned in reverse order by whatever they're sorted on. */
		order_results_reverse?: boolean;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
	};
	'effectiveSettings.list': {
		/** User id for whom you'd like to retrieve effective settings. If none is specified, the currently logged in user's id will be used. Only effective settings that apply to this `user_id` will be returned. An admin will see more settings than a regular user will. */
		user_id?: number;
		/** Only sections with settings modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only sections with settings modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
	};
	'estimateItems.create': {
		data: Array<{
			/** The estimated number of seconds. */
			estimated_seconds?: number;
			/** True or false. If false, this estimate is considered deleted. */
			active?: boolean;
			/** The estimate type. One of 'none' or 'tag_clouds'. */
			type: string;
			/** The customfielditem id if type is 'tag_clouds'. */
			type_id?: number;
			/** The estimate this estimate item belongs to. */
			estimate_id: number;
		}>;
	};
	'estimateItems.list': {
		/** Comma-separated list of estimate item ids. */
		ids?: Array<number>;
		/** Comma-separated list of estimate ids associated with an estimate item. */
		estimate_ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Only estimate items modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
		modified_before?: string;
		/** Only estimate items modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. */
		page?: number;
	};
	'estimateItems.update': {
		data: Array<{
			/** The estimated number of seconds. */
			estimated_seconds?: number;
			/** True or false. If false, this estimate is considered deleted. */
			active?: boolean;
			/** The estimate type. One of 'none' or 'tag_clouds'. */
			type?: string;
			/** The customfielditem id if type is 'tag_clouds'. */
			type_id?: number;
			/** Id of the estimate item. */
			id: number;
		}>;
	};
	'estimates.create': {
		data: Array<{
			/** True or false. If false, this estimate is considered deleted. */
			active?: boolean;
			/** The project that this estimate belongs to. */
			project_id: number;
			/** The estimate type. One of 'none' or 'customfields'. */
			estimate_by: string;
			/** The customfield id if estimate_by is 'customfields'. */
			estimate_by__id?: number;
		}>;
	};
	'estimates.list': {
		/** Comma-separated list of estimate ids. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Only estimates modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
		modified_before?: string;
		/** Only estimates modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. */
		page?: number;
	};
	'estimates.update': {
		data: Array<{
			/** True or false. If false, this estimate is considered deleted. */
			active?: boolean;
			/** Id of the estimate to update. */
			id: number;
		}>;
	};
	'files.delete': {
		/** Comma separated list of file ids you'd like to delete. */
		ids: Array<number>;
	};
	'files.list': {
		/** Comma separated list of one or more file ids you'd like to filter on. */
		ids?: Array<number>;
		/** Comma separated list of one or more user ids you'd like to filter on. Only files uploaded by these users will be returned. If `uploaded_by_user_ids` is not set, it will default to return files uploaded by the current user making the api request. */
		uploaded_by_user_ids?: Array<number>;
		/** Only files linked to this object type are returned. Allowed values: 'timesheet'. */
		linked_object_type?: string;
		/** Comma separated list of one or more linked object ids you'd like to filter on. */
		object_ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Only files modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only files modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'files.update': {
		data: Array<{
			/** Name of this file the file to edit. */
			file_name?: string;
			/** Base64 encoded string of this file. May only be set when adding a file. Not displayed in response to a request to list files or in `supplemental_data`. */
			file_data?: string;
			/** This is a key/value map of any additional data associated with this file. List of allowed keys: file_description: String Description of this file.image_rotation: Int Original image orientation in degrees. Accepted values are: 0 (top), 90 (right), 180 (bottom), 270 (left). */
			meta_data?: Record<string, TsheetsJsonValue>;
			/** Id of the file to edit. */
			id: number;
		}>;
	};
	'geofenceConfigs.list': {
		/** Comma separated list of one or more geofence config ids you'd like to filter on. Only geofence configs with an id set to one of these values will be returned. If omitted, all geofence configs matching other specified filters are returned. */
		ids?: Array<number>;
		/** Comma separated list of one or more types. If specified only geofence configs of that type will be returned. */
		type?: Array<string>;
		/** Comma separated list of one or more type ids you'd like to filter on. Only geofence configs with a type_id set to one of these values will be returned. */
		type_ids?: Array<number>;
		/** _true_ or _false_. If specified only geofence configs with matching enabled values will be returned. */
		enabled?: boolean;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Only geofence configs modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only geofence configs modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
		/** _true_ or _false_. If specified, only geofence configs related to a location that is mapped to a jobcode the user is assigned to will be returned. */
		by_jobcode_assignment?: boolean;
	};
	'groups.create': {
		data: Array<{
			/** true or false. If false, this group is considered archived. */
			active?: boolean;
			/** Name of the group. */
			name: string;
			/** List of id's for the users allowed to manage this group */
			manager_ids?: Array<number>;
		}>;
	};
	'groups.list': {
		/** Comma separated list of one or more group ids you'd like to filter on. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Comma separated list of one or more manager ids you'd like to filter on. */
		manager_ids?: Array<number>;
		/** Comma separated list of one or more group names you'd like to filter on. */
		name?: Array<string>;
		/** Only groups modified before this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_before?: string;
		/** Only groups modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. */
		page?: number;
	};
	'groups.update': {
		data: Array<{
			/** true or false. If false, this group is considered archived. */
			active?: boolean;
			/** Name associated with this group */
			name?: string;
			/** List of id's for the users allowed to manage this group */
			manager_ids?: Array<number>;
			/** Id of the group. */
			id: number;
		}>;
	};
	'invitations.create': {
		data: Array<{
			/** Method to be used for the invitation, either 'sms' or 'email' */
			contact_method: string;
			/** Email address or mobile phone number matching the type specified by the `contact_method` parameter. */
			contact_info: string;
			/** Id of User object. */
			user_id: number;
		}>;
	};
	'jobcodeAssignments.create': {
		data: Array<{
			/** User id for this jobcode assignment. _Note: Specify a `user_id` of 0 to indicate that this `jobcode_assignment` should apply to all users. This is equivalent to setting the `assigned_to_all` property to true on a jobcode object._ */
			user_id: number;
			/** Jobcode id for this jobcode assignment. */
			jobcode_id: number;
			/** true or false. Whether or not this assignment is 'active'. If _false_, then the assignment has been deleted. _true_ means it is in force. */
			active?: boolean;
		}>;
	};
	'jobcodeAssignments.delete': {
		/** Comma separated list of jobcode assignment ids you'd like to delete. */
		ids: Array<number>;
	};
	'jobcodeAssignments.list': {
		/** Comma separated string of one or more user ids for whom you'd like to retrieve jobcode assignments. If none are specified, all jobcode assignments (which you have rights to view) will be returned. Only jobcode assignments belonging to these `user_ids` or where the jobcode `assigned_to_all`… */
		user_ids?: Array<number>;
		/** Refers to the jobcode type - 'regular', 'pto', 'unpaid_break', 'paid_break', or 'all'. Defaults to 'regular'. */
		type?: string;
		/** If specified, only assignments for jobcodes with the given id are returned. */
		jobcode_id?: number;
		/** When omitted, all jobcode assignments are returned regardless of jobcode parent. If specified, only assignments for jobcodes with the given jobcode `parent_id` are returned. To get a list of only top-level jobcode assignments, pass in a `jobcode_parent_id` of _0_. */
		jobcode_parent_id?: number;
		/** 'yes', 'no, or 'both'. Default is 'both'. 'yes' means the assignment is active, 'no' means it is deleted/inactive. */
		active?: 'yes' | 'both' | 'no';
		/** 'yes', 'no, or 'both'. Default is 'both'. 'yes' means only assignments where the jobcode is active, 'no' means only assignments where jobcodes are inactive. */
		active_jobcodes?: 'yes' | 'both' | 'no';
		/** Only jobcode assignments modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only jobcode assignments modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'jobcodes.create': {
		data: Array<{
			/** Id of this jobcode's parent. 0 if it's top-level. */
			parent_id?: number;
			/** Name of the jobcode. */
			name: string;
			/** This is a shortened code or alias that is associated with the jobcode. It may only consist of letters and numbers. Must be unique for all jobcodes that share the same `parent_id`. _Note: If the Dial-in Add-on is installed, this field may only consist of numbers since it is used for jobcode… */
			short_code?: string;
			/** true or false. Indicates whether this jobcode is billable or not. */
			billable?: boolean;
			/** Dollar amount associated with this jobcode for billing purposes. Only effective if billable is _true_. */
			billable_rate?: number;
			/** true or false. Indicates whether this jobcode is assigned to all employees or not. */
			assigned_to_all?: boolean;
			/** If _true_, this jobcode is active. If _false_, this jobcode is archived. To archive a jobcode, set this field to _false_. When a jobcode is archived, any children underneath the jobcode are archived as well. Note that when you archive a jobcode, any jobcode assignments or customfield… */
			active?: boolean;
			/** If _true_ and the beta feature for two-way sync is enabled, then changes made to the jobcode are immediately shared with QBO. _Note: this property is present only if the beta two-way sync feature is enabled._ */
			connect_with_quickbooks?: boolean;
		}>;
	};
	'jobcodes.list': {
		/** Comma separated list of one or more jobcode ids you'd like to filter on. Only jobcodes with an id set to one of these values will be returned. If omitted, all jobcodes matching other specified filters are returned. */
		ids?: Array<number>;
		/** Default is _-1_ (meaning all jobcodes will be returned regardless of `parent_id`). Comma separated list of one or more jobcode `parent_ids` you'd like to filter on. Only jobcodes with a `parent_id` set to one of these values will be returned. Additionally you can use _0_ to get only the… */
		parent_ids?: Array<number>;
		/** * will be interpreted as a wild card. Starts matching from the beginning of the string. */
		name?: string;
		/** Indicates jobcode type. One of 'regular', 'pto', 'paid_break', 'unpaid_break', or 'all'. Default is 'regular'. */
		type?: string;
		/** 'yes', 'no', or 'both'. Default is 'yes'. If a jobcode is active, it is available for selection during time entry. */
		active?: 'yes' | 'no' | 'both';
		/** _true_ or _false_. If _true_, custom fields for this jobcode will be returned. If _false_, the customfields object will be omitted. */
		customfields?: boolean;
		/** Only jobcodes modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only jobcodes modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'jobcodes.update': {
		data: Array<{
			/** Id of this jobcode's parent. 0 if it's top-level. */
			parent_id?: number;
			/** Name of the jobcode. Cannot be more than 64 characters and must be unique for all jobcodes that share the same `parent_id`. */
			name?: string;
			/** This is a shortened code or alias that is associated with the jobcode. It may only consist of letters and numbers. Must be unique for all jobcodes that share the same `parent_id`. _Note: If the Dial-in Add-on is installed, this field may only consist of numbers since it is used for jobcode… */
			short_code?: string;
			/** true or false. Indicates whether this jobcode is billable or not. */
			billable?: boolean;
			/** Dollar amount associated with this jobcode for billing purposes. Only effective if billable is _true_. */
			billable_rate?: number;
			/** true or false. Indicates whether this jobcode is assigned to all employees or not. */
			assigned_to_all?: boolean;
			/** If _true_, this jobcode is active. If _false_, this jobcode is archived. To archive a jobcode, set this field to _false_. When a jobcode is archived, any children underneath the jobcode are archived as well. Note that when you archive a jobcode, any jobcode assignments or customfield… */
			active?: boolean;
			/** If _true_ and the beta feature for two-way sync is enabled, then changes made to the jobcode are immediately shared with QBO. _Note: this property is present only if the beta two-way sync feature is enabled._ */
			connect_with_quickbooks?: boolean;
			/** Id of the jobcode. */
			id: number;
		}>;
	};
	'lastModified.list': {
		/** Comma separated list of one or more endpoints. You can specify any endpoint - see each respective endpoint for the endpoint 'name' that you can use in this list. E.g. if you wanted to only check for changed timesheets and jobcodes, you'd specify _'timesheets,timesheets_deleted,jobcodes'_ as the… */
		endpoints?: Array<string>;
	};
	'locationMaps.list': {
		/** Comma separated list of one or more locations map ids you'd like to filter on. Only locations maps with an id set to one of these values will be returned. If omitted, all locations maps matching other specified filters are returned. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Only locations maps modified before this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_before?: string;
		/** Only locations maps modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. */
		page?: number;
		/** true or false. If specified only locations maps mapped to a jobcode the user is assigned to will be returned. */
		by_jobcode_assignment?: boolean;
	};
	'locations.create': {
		data: Array<{
			/** The first line of the street for the address. */
			addr1?: string;
			/** The second line of the street for the address. */
			addr2?: string;
			/** The city of the address. */
			city?: string;
			/** The state of the address. */
			state?: string;
			/** The postal code for the address. */
			zip?: string;
			/** The country of the address. */
			country?: string;
			/** If true, this location is active. If false, this location is archived. */
			active?: boolean;
			/** The latitude of the location (in signed degrees format). */
			latitude?: number;
			/** The longitude of the location (in signed degrees format). */
			longitude?: number;
			/** Notes related to the location. */
			notes?: string;
			/** A key/value map of all the objects linked to this location and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			formatted_address?: string;
			label?: string;
		}>;
	};
	'locations.list': {
		/** Comma separated list of one or more location ids you'd like to filter on. Only locations with an id set to one of these values will be returned. If omitted, all locations matching other specified filters are returned. */
		ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. If a location is active, it is available for selection during time entry. */
		active?: 'yes' | 'no' | 'both';
		/** Comma separated list of one or more of the following values: 'none', 'in_progress', 'retry', 'error', or 'complete'. If omitted, all locations matching other specified filters are returned. */
		geocoding_status?: Array<string>;
		/** Only locations modified before this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_before?: string;
		/** Only locations modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
		/** true or false. If specified, only locations mapped to a jobcode the user is assigned to will be returned. */
		by_jobcode_assignment?: boolean;
	};
	'locations.update': {
		data: Array<{
			/** The first line of the location's address */
			addr1?: string;
			/** The second line of the location's address */
			addr2?: string;
			/** The city of the location's address. */
			city?: string;
			/** The state of the location's address */
			state?: string;
			/** The postal code of the location's address */
			zip?: string;
			/** The country of the location's address */
			country?: string;
			/** If true, this location is active. If false, this location is archived. */
			active?: boolean;
			/** The latitude of the location (in signed degrees format). */
			latitude?: number;
			/** The longitude of the location (in signed degrees format). */
			longitude?: number;
			/** Notes related to the location. */
			notes?: string;
			/** A key/value map of all the objects linked to this location and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			/** Id of the location. */
			id: number;
			formatted_address?: string;
			label?: string;
		}>;
	};
	'managedClients.list': {
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'notifications.create': {
		data: Array<{
			/** Defaults to the requesting user (based on the Access Token). */
			user_id?: number;
			/** The message text of the notification. The maximum message length is 2000 characters. */
			message: string;
			/** The transport method of the notification. We support 'push', 'email', and 'dashboard'. The 'push' method utilizes the TSheets mobile app to deliver the notification to a mobile device. The 'email' method sends an Email to the user (if they have an Email address). The 'dashboard' method utilizes… */
			method?: string;
			/** The precheck macro name. Supported macros are 'on_the_clock', 'off_the_clock', and 'none'. The 'on_the_clock' macro will first check if the recipient is on the clock before sending and if not, will discard the notification. The 'off_the_clock' macro will first check if the recipient is off the… */
			precheck?: string;
			/** Date/time when this notification will be delivered, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Defaults to the current time. */
			delivery_time?: string;
		}>;
	};
	'notifications.delete': {
		/** Comma separated list of notification ids you'd like to delete. Note that notifications are actually deleted, not archived. */
		ids: Array<number>;
	};
	'notifications.list': {
		/** Comma separated list of one or more notification ids you'd like to filter on. Only notifications with an id set to one of these values will be returned. */
		ids?: Array<number>;
		/** Only notifications with a delivery date/time before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		delivery_before?: string;
		/** Only notifications with a delivery date/time after this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		delivery_after?: string;
		/** Only notifications linked to this user ID will be returned. */
		user_id?: number;
		/** Tracking ID string of a notification. Only the notification with this `msg_tracking_id` will be returned. */
		msg_tracking_id?: string;
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'projectActivities.list': {
		/** ID for one project you’d like to filter on. Only project_activity objects with a project_id set to this will be returned. */
		project_id?: number;
		/** Comma separated list of one or more project_activity ids you would like to filter on. Only project_activity objects with an id set to one of these values will be returned. If omitted, all project_activity records matching other specified filters are returned. */
		ids?: Array<number>;
		/** Comma separated list of one or more activity types you would like to filter on. Only with a name set to one of these values will be returned. If omitted, all project_activity objects matching other specified filters are returned. */
		activity_types?: Array<string>;
		/** Only project activities modified before this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_before?: string;
		/** Only project activities modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you would like to retrieve. Default is 1. */
		page?: number;
		/** Only project activities with an ID less than or equal to this will be returned. */
		max_id?: number;
	};
	'projectActivityReadTimes.create': {
		data: Array<{
			/** ID of the associated user. Only the current user id is allowed */
			user_id?: number;
			/** Id of Project object. */
			project_id: number;
		}>;
	};
	'projectActivityReadTimes.list': {
		/** Comma separated list of one or more project ids you would like to filter on. Only projects with an id set to one of these values will be returned. If omitted, all project_activity_read_times matching other specified filters are returned. */
		ids?: Array<number>;
		/** Only project_activity_read_times modified before this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_before?: string;
		/** Only project_activity_read_times modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you would like to retrieve. Default is 1. */
		page?: number;
	};
	'projectActivityReadTimes.update': {
		data: Array<{
			/** ID of the associated user. Only the current user id is allowed */
			user_id?: number;
			/** Id of Project object. */
			project_id: number;
		}>;
	};
	'projectActivityReplies.create': {
		data: Array<{
			/** true or false. If false, this project activity reply is considered archived. */
			active?: boolean;
			/** A key/value map of all the objects linked to this project activity reply and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			/** The note text itself */
			note: string;
			/** Id of Project Activity object. */
			project_activity_id: number;
		}>;
	};
	'projectActivityReplies.list': {
		/** ID for one project_activity_id you’d like to filter on. Only replies with a project_activity_id set to this will be returned. */
		project_activity_id: number;
		/** Comma separated list of one or more reply ids you would like to filter on. Only replies with an id set to one of these values will be returned. If omitted, all replies matching other specified filters are returned. */
		ids?: Array<number>;
		/** Comma separated list of one or more user ids you would like to filter on. Only replies with a user id set to one of these values will be returned. If omitted, all replies matching other specified filters are returned. */
		user_ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. If a reply is active, it is available for selection during time entry. */
		active?: 'yes' | 'no' | 'both';
		/** Only replies modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
		modified_before?: string;
		/** Only replies modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you would like to retrieve. Default is 1. */
		page?: number;
	};
	'projectActivityReplies.update': {
		data: Array<{
			/** 0 for inactive, 1 for active. Setting active to 0 will delete the reply from the feed. */
			active?: number;
			/** A key/value map of all the objects linked to this project activity reply and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			/** Project Activity Reply ID of the reply you want to update. */
			id: number;
			/** The note text itself. */
			note?: string;
		}>;
	};
	'projectNotes.create': {
		data: Array<{
			/** true or false. If false, this project note is considered archived. */
			active?: boolean;
			/** A key/value map of all the objects linked to this project note and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			/** The note text itself */
			note: string;
			/** List of file ids to be attached to this note. */
			files?: Array<string>;
			/** Id of Project object. */
			project_id: number;
			/** User ID to associate with this note */
			user_id?: number;
		}>;
	};
	'projectNotes.list': {
		/** ID for one project you’d like to filter on. Only notes with a project_id set to this will be returned. */
		project_id: number;
		/** Comma separated list of one or more notes ids you would like to filter on. Only notes with an id set to one of these values will be returned. If omitted, all notes matching other specified filters are returned. */
		ids?: Array<number>;
		/** Comma separated list of one or more user ids you would like to filter on. Only notes with a user id set to one of these values will be returned. If omitted, all notes matching other specified filters are returned. */
		user_ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. If a note is active, it is available for selection during time entry. */
		active?: 'yes' | 'no' | 'both';
		/** Only notes modified before this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_before?: string;
		/** Only notes modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you would like to retrieve. Default is 1. */
		page?: number;
	};
	'projectNotes.update': {
		data: Array<{
			/** 0 for inactive, 1 for active. This deletes the note from the feed. */
			active?: number;
			/** A key/value map of all the objects linked to this project note and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			/** Note ID of the note you want to update. */
			id: number;
			/** The note text itself. */
			note?: string;
			/** List of file ids to be attached to this note. Submit empty array to remove any attached files. */
			files?: Array<string>;
		}>;
	};
	'projects.create': {
		data: Array<{
			/** Name of project, ignored if job_code_id is provided. Limited to 64 characters. */
			name: string;
			/** Description text associated with project. Limited to 300 characters. */
			description?: string;
			/** Status of project. Allowed values include: 'not_started', 'in_progress', 'complete'. */
			status?: string;
			/** `YYYY-MM-DD` formatted date string. Must be before due date if one is defined. */
			start_date?: string;
			/** `YYYY-MM-DD` formatted date string. Must be after the start date if one is defined. */
			due_date?: string;
			/** `YYYY-MM-DD` formatted date string. Is automatically set when status is changed to complete, can also be set manually. */
			completed_date?: string;
			/** True or false. If false, this project is considered deleted. */
			active?: boolean;
			/** A key/value map of all the objects linked to this project and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			/** The jobcode that represents the project, used for tracking time against the project. If an id is provided on create we use the jobcode provided, otherwise a new jobcode is automatically generated. The provided jobcode must have no children and cannot already be mapped to an existing project. */
			jobcode_id?: number;
			/** This jobcode is set as the parent of the project's jobcode. This jobcode cannot be already tied to an existing project. If the jobcode_id is also provided on POST its parent must match this id. */
			parent_jobcode_id?: number;
		}>;
	};
	'projects.list': {
		/** Comma-separated list of project ids. */
		ids?: Array<number>;
		/** Comma-separated list of jobcode ids associated with a project. */
		jobcode_ids?: Array<number>;
		/** Id of a project jobcode's parent to use for filtering. Only projects whose jobcode has a `parent_id` set to this value will be returned. */
		parent_jobcode_id?: number;
		/** * will be interpreted as a wild card. Starts matching from the beginning of the string. */
		name?: string;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** true or false. If specified, only projects with a `jobcode_id` the user is assigned to will be returned. */
		by_jobcode_assignment?: boolean;
	};
	'projects.update': {
		data: Array<{
			/** Name of project. When updated this will also update the name of the related jobcode. Limited to 64 characters. */
			name: string;
			/** Description text associated with project. Limited to 300 characters. */
			description?: string;
			/** Status of project. Allowed values include: 'not_started', 'in_progress', 'complete'. If status is set to complete the completed date is also set and the related jobcode is archived. */
			status?: string;
			/** `YYYY-MM-DD` formatted date string. Must be before due date if one is defined. */
			start_date?: string;
			/** `YYYY-MM-DD` formatted date string. Must be after the start date if one is defined. */
			due_date?: string;
			/** `YYYY-MM-DD` formatted date string. Is automatically set when status is changed to complete, can also be set manually. */
			completed_date?: string;
			/** True or false. If false, this project is considered deleted. */
			active?: boolean;
			/** A key/value map of all the objects linked to this project and the corresponding object ids. */
			linked_objects?: Record<string, TsheetsJsonValue>;
			id: number;
		}>;
	};
	'reminders.create': {
		data: Array<{
			/** The type of this reminder object. Supported reminder_types are 'clock-in' and 'clock-out'. */
			reminder_type: string;
			/** The 24-hour time that the reminder should be sent, expressed as "hh:mm:ss". The time should be in the user's local time and must be in even 5 minute increments. For example: '13:45:00' or '08:00:00'. */
			due_time: string;
			/** A comma-separated list of the days of the week when the reminder should be sent. The value can be any combination of 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri' and 'Sat'. For example: 'Mon,Tue,Wed,Thu,Fri' or 'Tue,Sat'. */
			due_days_of_week: string;
			/** A comma-separated list of the transport method(s) indicating how the reminder message should be sent. The value can be any combination of 'Push', 'SMS' and 'Email'. For example: "Push,SMS". The 'Push' method utilizes the TSheets mobile app to deliver the notification to a mobile device. The… */
			distribution_methods: string;
			/** true or false. If _true_, this reminder is active and will be evaluated at the 'due_time' and 'due_days_of_week'. If false, this reminder is inactive and will not be evaluated. If `active` = _false_ for user-specific reminders, then the company-wide reminder (of the same reminder type) will apply. */
			active: boolean;
			/** true or false. If _true_, the reminder is enabled and will be sent at the 'due_time' and 'due_days_of_week'. If false, the reminder is disabled and will not be sent. A user with an active (`active` = _true_) but disabled (`enabled` = _false_) reminder will not receive that reminder type… */
			enabled: boolean;
			/** Id of the user that this reminder pertains to. A `user_id` of _0_ indicates that this is a company-wide reminder. */
			user_id: number;
		}>;
	};
	'reminders.list': {
		/** Comma-separated list of one or more user ids to retrieve reminders for. Include a `user_id` of _0_ to retrieve company-wide reminders. */
		user_ids: Array<number>;
		/** Comma-separated list of one or more reminder types to retrieve reminders for. Current legal values are 'clock-in' and 'clock-out'. For example, specify 'clock-in,clock-out' to retrieve both clock-in and clock-out reminders. */
		reminder_types?: Array<string>;
		/** Only reminders modified since this date/time will be returned, in ISO 8601 format (YYYY-MM-DDThh:mm:ss±hh:mm) */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
	};
	'reminders.update': {
		data: Array<{
			/** The type of this reminder object. Supported reminder_types are 'clock-in' and 'clock-out'. */
			reminder_type?: string;
			/** The 24-hour time that the reminder should be sent, expressed as 'hh:mm:ss'. The time should be in the recipient user's local time and must be in even 5 minute increments. For example: '13:45:00' or '08:00:00'. */
			due_time?: string;
			/** A comma-separated list of the days of the week when the reminder should be sent. The value can be any combination of 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri' and 'Sat'. For example: 'Mon,Tue,Wed,Thu,Fri' or 'Tue,Sat'. */
			due_days_of_week?: string;
			/** A comma-separated list of the transport method(s) indicating how the reminder message should be sent. The value can be any combination of 'Push', 'SMS' and 'Email'. For example: 'Push,SMS'. The 'Push' method utilizes the TSheets mobile app to deliver the notification to a mobile device. */
			distribution_methods?: string;
			/** If true, this reminder is active and will be evaluated at the 'due_time' and 'due_days_of_week'. If false, this reminder is inactive and will not be evaluated. If `active`=_false_ for user-specific reminders, then the company-wide reminder of the same reminder type will apply. */
			active?: boolean;
			/** If _true_, the reminder is enabled and will be sent at the 'due_time' and 'due_days_of_week'. If _false_, the reminder is disabled and will not be sent. A user with an active (`active` = _true_), but disabled (`enabled` = _false_) reminder will not receive that reminder type regardless of how… */
			enabled?: boolean;
			/** Id of the reminder. */
			id: number;
		}>;
	};
	'reports.currentTotals': {
		data: {
			/** A comma-separated list of user ids. Only totals for these users will be included. */
			user_ids?: string;
			/** A comma-separated list of group ids. Only totals for users from these groups will be included. */
			group_ids?: string;
			/** 'yes', 'no', or 'both'. Default is 'no'. If a user is `on_the_clock`, it means the user is currently working (has not clocked out yet). */
			on_the_clock?: 'yes' | 'no' | 'both';
			/** Represents the page of results you'd like to retrieve. Default is 1. */
			page?: number;
			/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
			limit?: number;
			/** Attribute name by which to order the result data, one of: 'username', 'first_name', 'last_name', 'group_name', 'group_id', 'shift_seconds', or 'day_seconds'. */
			order_by?: string;
			/** Either _true_ or _false_. If _true_, result data will be ordered descending by the attribute specified in the `order_by` filter. */
			order_desc?: boolean;
		};
	};
	'reports.payroll': {
		data: {
			/** `YYYY-MM-DD` formatted date. Any time with a date falling on or after this date will be included. */
			start_date: string;
			/** `YYYY-MM-DD` formatted date. Any time with a date falling on or before this date will be included. */
			end_date: string;
			/** A comma-separated list of user ids. Only time for these users will be included. */
			user_ids?: string;
			/** A comma-seperated list of group ids. Only time for users from these groups will be included. */
			group_ids?: string;
			/** 'yes' or 'no'. Default is 'no'. If 'yes', all users will be included in the output, even if they had zero hours for the time period. */
			include_zero_time?: 'yes' | 'no';
			/** 'yes' or 'no'. If 'yes', overtime will be formatted such that it includes the time for individual multipliers and can support more than just 1.5x (ot) and 2x (dt) overtime. _Note: For `advanced_overtime` the default for api keys created before Oct 25th 2017 is 'no', however, the default for api… */
			advanced_overtime?: 'yes' | 'no';
		};
	};
	'reports.payrollByJobcode': {
		data: {
			/** `YYYY-MM-DD` formatted date. Any time with a date falling on or after this date will be included. */
			start_date: string;
			/** `YYYY-MM-DD` formatted date. Any time with a date falling on or before this date will be included. */
			end_date: string;
			/** A comma-separated list of user ids. Only time for these users will be included. */
			user_ids?: string;
			/** A comma-separated list of group ids. Only time for users from these groups will be included. */
			group_ids?: string;
			/** 'yes' or 'no'. If 'yes', overtime will be formatted such that it includes the time for individual multipliers and can support more than just 1.5x (ot) and 2x (dt) overtime. _Note: For `advanced_overtime` the default for api keys created before Oct 25th 2017 is 'no', however, the default for api… */
			advanced_overtime?: 'yes' | 'no';
		};
	};
	'reports.project': {
		data: {
			/** `YYYY-MM-DD` formatted date. Any time with a date falling on or after this date will be included. */
			start_date: string;
			/** `YYYY-MM-DD` formatted date. Any time with a date falling on or before this date will be included. */
			end_date: string;
			/** A comma-separated list of user ids. Only time for these users will be included. */
			user_ids?: string;
			/** A comma-seperated list of group ids. Only time for users from these groups will be included. */
			group_ids?: string;
			/** A comma-seperated list of jobcode ids. Only time for these jobcodes will be included. */
			jobcode_ids?: string;
			/** The type of jobcodes to include. 'regular', 'pto', 'unpaid_break', 'paid_break', or 'all'. Default is 'all' */
			jobcode_type?: string;
			/** An object with customfield_id as the properties, and each value being an array of customfielditem values. i.e. `"customfielditems": {` `"12437": [` `"ProjectX",` `"Wolverine"` `]` `}` */
			customfielditems?: Record<string, TsheetsJsonValue>;
		};
	};
	'reports.projectEstimate': {
		data: {
			/** Array of one or more project ids. Only time for these projects will be included. */
			project_ids?: Array<number>;
			/** A jobcode id. Only time for projects under this jobcode will be included. */
			parent_jobcode_id?: number;
			/** Array of one or more jobcode ids. Only time for projects associated with these jobcodes will be included. */
			jobcode_ids?: Array<number>;
			/** Array of one or more project statuses. 'in_progress', 'complete'. */
			statuses?: Array<string>;
			/** A page number. Default is 1. */
			page?: number;
			/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
			limit?: number;
			/** 'yes', 'no', or 'both'. Default is 'yes'. */
			active?: 'yes' | 'no' | 'both';
			/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
			supplemental_data?: 'yes' | 'no';
			/** 'yes' or 'no'. Default is 'no'. Indicates whether results should be returned as an array instead of an object. */
			results_as_array?: 'yes' | 'no';
			/** Multi-field sorting. Comma seperated list of fields to sort on. Default is '+name'. Sorting begins with left-most field and continues to the right. Requires directional operator ('-' = 'descending', '+' = 'ascending') in front of each field name. Sorting occurs before any pagination is applied.… */
			sort_by?: string;
			/** An object with a key/value map of properties and search terms. List of allowed keys: name: String * will be interpreted as a wild card. Starts matching from the beginning of the string. */
			search?: Record<string, TsheetsJsonValue>;
			/** 'yes' or 'no'. Default is 'no'. Indicates whether to filter results on time tracked dates. */
			has_time_tracked?: 'yes' | 'no';
			/** `YYYY-MM-DD` formatted date. Any time with a time tracked falling on or after this date will be included. */
			time_tracked_start_date?: string;
			/** `YYYY-MM-DD` formatted date. Any time with a time tracked falling on or before this date will be included. */
			time_tracked_end_date?: string;
		};
	};
	'reports.projectEstimateDetail': {
		data: {
			/** A of project id. Only time for this project will be included. */
			project_id: number;
			/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
			supplemental_data?: 'yes' | 'no';
			/** 'yes' or 'no'. Default is 'no'. Indicates whether results should be returned as an array instead of an object. */
			results_as_array?: 'yes' | 'no';
		};
	};
	'scheduleCalendars.list': {
		/** Comma separated list of one or more schedule calendar ids you'd like to filter on. Only schedule calendars with an id set to one of these values will be returned. */
		ids?: Array<number>;
		/** Only schedule calendars modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only schedule calendars modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'scheduleEvents.create': {
		data: Array<{
			/** Id of the Schedule Calendar that contains this event. */
			schedule_calendar_id: number;
			start: string;
			end: string;
			/** If _true_, the event duration is all day on the day specified in start. If _false_, the event duration is determined by date/time specified in end. */
			all_day: boolean;
			/** Ids of the user(s) assigned to this event. Empty array if the event is unassigned. Changing the assigned user IDs of an event may result in multiple event modifications. Check for a `201` status code and the supplemental data portion of the response for additional event modifications. */
			assigned_user_ids?: Array<number>;
			/** Id of the jobcode associated with this event. */
			jobcode_id?: number;
			/** If _true_, the event is active. If _false_, the event has been deleted/archived. */
			active?: boolean;
			/** If _true_, the event is a draft. If _false_, the event is published. Saving a published event will send the appropriate event published notifications to the assigned users. */
			draft?: boolean;
			/** Timezone of the schedule event. (i.e. America/Denver) */
			timezone?: string;
			/** Title or name of this event. */
			title?: string;
			/** Notes associated with the event. */
			notes?: string;
			/** Location of the event. Location can be an address, business name, GPS coordinate, etc., so when users click on the location it will open it up in their mapping application. */
			location?: string;
			/** Hex color code assigned to this schedule event. See the table below for a list of valid hex color codes. */
			color?: string;
			/** Only present if the Advanced Tracking Add-on is installed. This is a key / value map of customfield ids to the customfield items that are associated with the event. */
			customfields?: Record<string, TsheetsJsonValue>;
			/** 'base' or 'instance'. Default is 'instance'. If 'instance' is specified, supplemental events that are created for multiple users will be returned as individual single events for each assigned user. If 'base' is specified, supplemental events that are created for multiple users will be returned… */
			team_events?: 'base' | 'instance';
		}>;
	};
	'scheduleEvents.list': {
		/** Comma separated list of one or more schedule event ids you'd like to filter on. Only schedule events with an id set to one of these values will be returned. */
		ids?: Array<number>;
		/** Comma-separated list of one or more user ids to retrieve schedule events for. */
		users_ids?: Array<number>;
		/** Comma separated list of one or more schedule calendar ids you'd like to filter on. Only schedule events with a schedule calendar id set to one of these values will be returned. */
		schedule_calendar_ids: Array<number>;
		/** A comma-separated string of jobcode ids. Only schedule events with these jobcodes will be returned. */
		jobcode_ids?: Array<number>;
		/** Only schedule events starting on or after this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		start?: string;
		/** Only schedule events ending on or before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		end?: string;
		/** 'yes', 'no' or 'both'. Default is 'both'. Only schedule events whose active state match the requested filter will be returned. */
		active?: 'yes' | 'no' | 'both';
		/** '0', '-1' or '1' . Default is '1'. Only schedule events whose users are active will be returned by default. 0 will return events for inactive users. -1 will return events for active and inactive users. */
		active_users?: number;
		/** 'yes', 'no' or 'both'. Default is 'no'. Only schedule events whose draft state match the requested filter will be returned. */
		draft?: 'yes' | 'no' | 'both';
		/** 'base' or 'instance'. Default is 'instance'. If 'instance' is specified, events that are assigned to multiple users will be returned as individual single events for each assigned user. If 'base' is specified, events that are assigned to multiple users will be returned as one combined event for… */
		team_events?: 'base' | 'instance';
		/** Only schedule events modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only schedule events modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'scheduleEvents.update': {
		data: Array<{
			/** Id of the calendar that contains this event. */
			schedule_calendar_id?: number;
			/** Date/time that represents the start time of this schedule event, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
			start?: string;
			/** Date/time that represents the end time of this schedule event, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`) */
			end?: string;
			/** If _true_, the event duration is all day on the day specified in start. If false, the event duration is determined by date/time specified in end. */
			all_day?: boolean;
			/** Ids of the user(s) assigned to this event. Empty array if the event is unassigned. Changing the assigned user IDs of an event may result in multiple event modifications. Check for a `201` status code and the supplemental data portion of the response for additional event modifications. */
			assigned_user_ids?: Array<number>;
			/** Id of the jobcode associated with this event. */
			jobcode_id?: number;
			/** If _true_, the event is active. If _false_, the event has been deleted/archived. */
			active?: boolean;
			/** If _true_, the event is a draft. If _false_, the event is published. Saving a published event will send the appropriate event published notifications to the assigned users. */
			draft?: boolean;
			/** Timezone of the schedule event. (i.e. America/Denver) */
			timezone?: string;
			/** Title or name of this event. */
			title?: string;
			/** Notes associated with the event. */
			notes?: string;
			/** Location of the event. Location can be an address, business name, GPS coordinate, etc., so when users click on the location it will open it up in their mapping application. */
			location?: string;
			/** Hex color code assigned to this schedule event. See the table below for a list of valid hex color codes. */
			color?: string;
			/** Only present if the Advanced Tracking Add-on is installed. This is a key / value map of customfield ids to the customfield items that are associated with the event. */
			customfields?: Record<string, TsheetsJsonValue>;
			/** Id of the Schedule Calendar Event. */
			id: number;
			/** 'base' or 'instance'. Default is 'instance'. If 'instance' is specified, supplemental events that are created for multiple users will be returned as individual single events for each assigned user. If 'base' is specified, supplemental events that are created for multiple users will be returned… */
			team_events?: 'base' | 'instance';
		}>;
	};
	'timeOffRequestEntries.create': {
		data: Array<{
			/** Id for the Time Off Request that this entry will belong to. The Time Off Request this entry is assigned to will determine the user assigned to this time off request entry. Only administrators or group managers may add time off request entries for users other than themselves. Furthermore,… */
			time_off_request_id: number;
			/** One of: 'pending', 'approved', 'denied', or 'canceled'. */
			status?: string;
			/** Either 'manual' or 'regular'. Manual time off request entries have a date and a duration (in seconds). Regular time off request entries have a start/end time for determining availability in Schedule. */
			entry_method: 'manual' | 'regular';
			/** The total number of seconds recorded for this time off request entry. */
			duration: number;
			/** Jobcode id for the jobcode that this time off request entry is recorded against. */
			jobcode_id: number;
			/** User id for the user that this time off request entry belongs to. */
			user_id?: number;
			/** Date/time that represents the start time of this of this time off request entry, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss?hh:mm`). */
			start_time?: string;
			/** Date/time that represents the end time of this of this time off request entry, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss?hh:mm`). */
			end_time?: string;
			/** The date the time off request entry is for (`YYYY-MM-DD` format). */
			date?: string;
		}>;
	};
	'timeOffRequestEntries.list': {
		/** Comma separated list of one or more time off request entry ids you'd like to filter on. Only time off request entries with an id set to one of these values will be returned. */
		ids?: Array<number>;
		/** Comma separated list of one or more Time Off Request ids you'd like to filter on. Only time off request entries associated with a time off request id set to one of these values will be returned. */
		time_off_request_ids?: Array<number>;
		/** Comma separated list of one or more user ids. Only time off requests linked to one of these user ids will be returned. Only administrators or group managers may retrieve time off requests for users other than themselves. Furthermore, administrators or group managers may only retrieve time off… */
		approver_user_ids?: Array<number>;
		/** One of: 'pending', 'approved', 'denied', or 'canceled'. */
		status?: string;
		/** Only time off request entries set for this date will be returned (`YYYY-MM-DD` format). */
		date?: string;
		/** Only time off request entries with a `start_time` greater than or equal to this Date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		start_time?: string;
		/** Only time off request entries with a `start_time` less than or equal to this Date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		end_time?: string;
		/** Comma separated list of one or more jobcode ids you'd like to filter on. Only time off request entries with a jobcode id set to one of these values will be returned. */
		jobcode_ids?: Array<number>;
		/** Comma separated list of one or more user ids. Only time off request entries linked to one of these user ids will be returned. Only administrators or group managers may retrieve time off request entries for users other than themselves. Furthermore, administrators or group managers may only… */
		user_ids?: Array<number>;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'timeOffRequestEntries.update': {
		data: Array<{
			/** Id for the Time Off Request that this entry belongs to. */
			time_off_request_id?: number;
			/** One of: 'pending', 'approved', 'denied', or 'canceled'. */
			status?: string;
			/** Either 'manual' or 'regular'. Manual time off request entries have a date and a duration (in seconds). Regular time off request entries have a start/end time (duration is calculated by TSheets) for determining availability in Schedule. Unique properties for each entry method type are below. */
			entry_method?: 'manual' | 'regular';
			/** The total number of seconds recorded for this time off request entry. */
			duration?: number;
			/** Jobcode id for the jobcode that this time off request entry is recorded against. */
			jobcode_id?: number;
			/** User id for the user that this time off request entry belongs to. */
			user_id?: number;
			/** Date/time that represents the start time of this of this time off request entry, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss?hh:mm`). */
			start_time?: string;
			/** Date/time that represents the end time of this of this time off request entry, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss?hh:mm`). */
			end_time?: string;
			id: number;
		}>;
	};
	'timeOffRequests.create': {
		data: Array<{
			/** Defaults to the requesting user (based on the Access Token). Only administrators or group managers may add time off requests for users other than themselves. Furthermore, administrators or group managers may only add time off requests for users that belong to their company. */
			user_id?: number;
			time_off_request_notes?: Array<{
				note?: string;
			}>;
			time_off_request_entries: Array<{
				date?: string;
				entry_method?: string;
				duration?: number;
				jobcode_id?: number;
			}>;
			/** One of: 'pending', 'approved', 'denied', or 'canceled'. */
			status?: string;
			/** If _true_, this time off request is active. If _false_, this time off request is archived. */
			active?: boolean;
			/** Id of the time of request that this note belong to. */
			time_off_request_id?: number;
			/** The note the user wrote. */
			note?: string;
		}>;
	};
	'timeOffRequests.list': {
		/** Comma separated list of one or more time off request ids you'd like to filter on. Only time off requests with an id set to one of these values will be returned. */
		ids?: Array<number>;
		/** Comma separated list of one or more user ids. Only time off requests linked to one of these user ids will be returned. Only administrators or group managers may retrieve time off requests for users other than themselves. Furthermore, administrators or group managers may only retrieve time off… */
		user_ids?: Array<number>;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'timeOffRequests.update': {
		data: Array<{
			/** User id for the user that this time off request belongs to. */
			user_id?: number;
			time_off_request_notes?: Array<{
				id?: number;
				note: string;
			}>;
			time_off_request_entries?: Array<{
				id?: number;
				date?: string;
				duration?: number;
				jobcode_id?: number;
			}>;
			/** One of: 'pending', 'approved', 'denied', or 'canceled'. */
			status?: string;
			/** If _true_, this time off request is active. If _false_, this time off request is archived. */
			active?: boolean;
			/** Id of the time of request that this note belong to. */
			time_off_request_id?: number;
			/** The note the user wrote. */
			note?: string;
			id: number;
		}>;
	};
	'timesheets.create': {
		data: Array<
			| {
					/** User id that this timesheet will be recorded against. */
					user_id: number;
					/** Jobcode id that you'd like this timesheet to be recorded against. */
					jobcode_id: number;
					/** Notes associated with this timesheet. */
					notes?: string;
					/** A key/value map of customfield ids to the customfield items that are associated with the timesheet. _Note: this property is present only if the Custom Fields Add-On is installed._ */
					customfields?: Record<string, TsheetsJsonValue>;
					type: 'regular';
					/** Attachment IDs. */
					attached_files?: Array<number>;
					/** `YYYY-MM-DD` formatted date string. Date you'd like the manual timesheet recorded against. */
					date?: string;
					/** Number of seconds that you'd like to record against this manual timesheet. Will get converted to hours, rounded to the nearest 2 decimal places when the timesheet is saved. */
					duration?: number;
					/** Start time of the timesheet, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Time should reflect the user's local time. */
					start: string;
					/** End time of the timesheet, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Time should reflect the user's local time. */
					end: string;
			  }
			| {
					/** User id that this timesheet will be recorded against. */
					user_id: number;
					/** Jobcode id that you'd like this timesheet to be recorded against. */
					jobcode_id: number;
					/** Notes associated with this timesheet. */
					notes?: string;
					/** A key/value map of customfield ids to the customfield items that are associated with the timesheet. _Note: this property is present only if the Custom Fields Add-On is installed._ */
					customfields?: Record<string, TsheetsJsonValue>;
					type: 'manual';
					/** Attachment IDs. */
					attached_files?: Array<number>;
					/** `YYYY-MM-DD` formatted date string. Date you'd like the manual timesheet recorded against. */
					date: string;
					/** Number of seconds that you'd like to record against this manual timesheet. Will get converted to hours, rounded to the nearest 2 decimal places when the timesheet is saved. */
					duration: number;
					/** Start time of the timesheet, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Time should reflect the user's local time. */
					start?: string;
					/** End time of the timesheet, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Time should reflect the user's local time. */
					end?: string;
			  }
		>;
	};
	'timesheets.delete': {
		/** Comma separated list of timesheet ids you'd like to delete. Note that timesheets are actually _deleted_, not archived. */
		ids: Array<number>;
	};
	'timesheets.list': {
		/** Comma separated list of one or more timesheet ids you'd like to filter on. Only timesheets with an id set to one of these values will be returned. If omitted, all timesheets matching other specified filters are returned. */
		ids?: Array<number>;
		/** `YYYY-MM-DD` formatted date. Any timesheets with a date falling on or after this date will be returned. */
		start_date?: string;
		/** `YYYY-MM-DD` formatted date. Any timesheets with a date falling on or before this date will be returned. */
		end_date?: string;
		/** A comma-separated string of jobcode ids. Only time recorded against these jobcodes or one of their children will be returned. */
		jobcode_ids?: Array<number>;
		/** A comma-separated string of payroll ids. Only time recorded against users with these payroll ids will be returned. */
		payroll_ids?: Array<number>;
		/** A comma-separated list of user ids. Only timesheets linked to these users will be returned. */
		user_ids?: Array<number>;
		/** A comma-separated list of group ids. Only timesheets linked to users from these groups will be returned. */
		group_ids?: Array<number>;
		/** 'yes', 'no', or 'both'. Default is 'no'. If a timesheet is on_the_clock, it means the user is currently working (has not clocked out yet). */
		on_the_clock?: 'yes' | 'no' | 'both';
		/** 'regular', 'pto', 'paid_break', 'unpaid_break', or 'all'. Default is 'all'. Only timesheets linked to a jobcode of the given type are returned. */
		jobcode_type?: 'regular' | 'pto' | 'paid_break' | 'unpaid_break' | 'all';
		/** Only timesheets modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only timesheets modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'timesheets.update': {
		data: Array<{
			/** User id for the user that this timesheet belongs to. */
			user_id?: number;
			/** Jobcode id that you'd like this timesheet to be recorded against. */
			jobcode_id?: number;
			/** Notes you'd like associated with this timesheet. */
			notes?: string;
			/** A key/value map of customfield ids to the customfield items that are associated with the timesheet. _Note: The customfields property is only applicable if the Advanced Tracking Add-on is installed._ */
			customfields?: Record<string, TsheetsJsonValue>;
			/** Either 'regular' or 'manual'. Regular timesheets have a `start` & `end` time (duration is calculated by TSheets). Manual timesheets have a `date` and a `duration` (in seconds). Unique properties for each timesheet type are below. */
			type?: 'regular' | 'manual';
			/** Attachment IDs. */
			attached_files?: Array<number>;
			/** `YYYY-MM-DD` formatted date string. Date you'd like the manual timesheet recorded against. */
			date?: string;
			/** Number of seconds that you'd like to record against this manual timesheet. Will get converted to hours, rounded to the nearest 2 decimal places when the timesheet is saved. */
			duration?: number;
			/** Timesheet id of the timesheet that you are going to edit. */
			id: number;
			/** Start time of the timesheet, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Time should reflect the user's local time. */
			start?: string;
			/** End time of the timesheet, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). Time should reflect the user's local time. Enter an empty string to make the timesheet active. */
			end?: string;
			/** This is a string that will be logged as part of the timesheet history when someone is put on the clock, or a timesheet is created with both start and end. */
			origin_hint_start?: string;
			/** This is a string that will be logged as part of the timesheet history when someone is taken off the clock, or a timesheet is created with both start and end. */
			origin_hint_end?: string;
		}>;
	};
	'users.create': {
		data: Array<{
			/** First name of the employee. */
			first_name: string;
			/** Last name of the employee. */
			last_name: string;
			/** The display name of user. NOTE: field will always be empty string unless feature GED_INCLUSION is enabled (contact support for more info), if feature is enabled then value will be a non-null display_name value (users who have not setup their display_name will return '') */
			display_name?: string;
			/** Id of the group this user belongs to. */
			group_id?: number;
			/** _true_ or _false_. If _false_, this user is considered archived. */
			active?: boolean;
			/** Unique number associated with this user. For your reference only. */
			employee_number?: number;
			/** _true_ or _false_. Indicates whether or not the user is salaried. */
			salaried?: boolean;
			/** _true_ or _false_ Indicates e.g. whether or not the user is eligible for overtime pay. */
			exempt?: boolean;
			/** Username that will be used by the employee to log on to TSheets. */
			username: string;
			/** Email address associated with this user. */
			email?: string;
			/** Unique company wide string associated with this user. Usually used for linking with external systems. */
			payroll_id?: string;
			/** Date on which this user was hired (`YYYY-MM-DD` format). */
			hire_date?: string;
			/** Date on which this user was terminated (`YYYY-MM-DD` format). */
			term_date?: string;
			/** Mobile phone number associated with this user. */
			mobile_number?: string;
			/** The latest date this user has submitted timesheets up to (`YYYY-MM-DD` format). _Note: requires the Approvals Add-On to be installed._ _Note: this property is **read-only** unless the account setting `approvals->settings->employee_approval = 1`. See Effective Settings documentation for details._ */
			submitted_to?: string;
			/** The latest date this user has had timesheets approved to (`YYYY-MM-DD` format). _Note: requires the Approvals Add-On to be installed._ _Note: When updating this value, if the value is greater than the `submitted_to` date for this user, both properties will be updated. This is the equivalent of a… */
			approved_to?: string;
			/** If true, this user will be required to change their password on their next login. This property is deprecated for _Create_ and _Update_ operations. */
			require_password_change?: boolean;
			/** May only be set when editing the currently authenticated user (i.e. you may only edit your own password). This property is deprecated for _Create_ and _Update_ operations. */
			password?: string;
			/** Used for logging into a Kiosk or similar. */
			login_pin?: number;
			/** The permission settings that apply to this user. */
			permissions?: Record<string, TsheetsJsonValue>;
			/** A key/value map of customfield ids to the customfield items that are associated with the user. _Note: this property is present only if the Custom Fields Add-On is installed._ */
			customfields?: Record<string, TsheetsJsonValue>;
		}>;
	};
	'users.list': {
		/** Comma separated list of one or more user ids you'd like to filter on. */
		ids?: Array<number>;
		/** Comma separated list of one or more user ids you'd like to filter on. Specifically, the user ids you'd like to exclude. */
		not_ids?: Array<number>;
		/** Comma separated list of one or more employee numbers you'd like to filter on. */
		employee_numbers?: Array<number>;
		/** Comma separated list of one or more usernames you'd like to filter on. */
		usernames?: Array<string>;
		/** Comma separated list of one or more group ids you'd like to filter on. */
		group_ids?: Array<number>;
		/** Comma separated list of one or more group ids you'd like to filter on. Specifically, the group ids you'd like to exclude. */
		not_group_ids?: Array<number>;
		/** A comma-separated string of payroll ids. Only users with these payroll ids will be returned. */
		payroll_ids?: Array<string>;
		/** 'yes', 'no', or 'both'. Default is 'yes'. */
		active?: 'yes' | 'no' | 'both';
		/** * will be interpreted as a wild card. Starts matching from the beginning of the string. */
		first_name?: string;
		/** * will be interpreted as a wild card. Starts matching from the beginning of the string. */
		last_name?: string;
		/** Only users modified before this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_before?: string;
		/** Only users modified since this date/time will be returned, in ISO 8601 format (`YYYY-MM-DDThh:mm:ss±hh:mm`). */
		modified_since?: string;
		/** 'yes' or 'no'. Default is 'yes'. Indicates whether supplemental data should be returned. */
		supplemental_data?: 'yes' | 'no';
		/** Represents how many results you'd like to retrieve per request. Default is 200. Max is 200. If present, this value must be: an integer, greater than zero, and not greater than 200. Setting `limit` less than 1 or greater than 200 will result in an error. */
		limit?: number;
		/** Represents the page of results you'd like to retrieve. Default is 1. */
		page?: number;
	};
	'users.update': {
		data: Array<{
			/** First name of user. */
			first_name?: string;
			/** Last name of user. */
			last_name?: string;
			/** The display name of user. NOTE: field will always be empty string unless feature GED_INCLUSION is enabled (contact support for more info), if feature is enabled then value will be a non-null display_name value (users who have not setup their display_name will return '') */
			display_name?: string;
			/** Id of the group this user belongs to. */
			group_id?: number;
			/** _true_ or _false_. If _false_, this user is considered archived. */
			active?: boolean;
			/** Unique number associated with this user. For your reference only. */
			employee_number?: number;
			/** _true_ or _false_. Indicates whether or not the user is salaried. */
			salaried?: boolean;
			/** _true_ or _false_ Indicates e.g. whether or not the user is eligible for overtime pay. */
			exempt?: boolean;
			/** Username of the user to update. */
			username?: string;
			/** Email address associated with this user. */
			email?: string;
			/** Unique company wide string associated with this user. Usually used for linking with external systems. */
			payroll_id?: string;
			/** Date on which this user was hired (`YYYY-MM-DD` format). */
			hire_date?: string;
			/** Date on which this user was terminated (`YYYY-MM-DD` format). */
			term_date?: string;
			/** Mobile phone number associated with this user. */
			mobile_number?: string;
			/** The latest date this user has submitted timesheets up to (`YYYY-MM-DD` format). _Note: requires the Approvals Add-On to be installed._ _Note: this property is **read-only** unless the account setting `approvals->settings->employee_approval = 1`. See Effective Settings documentation for details._ */
			submitted_to?: string;
			/** The latest date this user has had timesheets approved to (`YYYY-MM-DD` format). _Note: requires the Approvals Add-On to be installed._ _Note: When updating this value, if the value is greater than the `submitted_to` date for this user, both properties will be updated. This is the equivalent of a… */
			approved_to?: string;
			/** If true, this user will be required to change their password on their next login. This property is deprecated for _Create_ and _Update_ operations. */
			require_password_change?: boolean;
			/** May only be set when editing the currently authenticated user (i.e. you may only edit your own password). This property is deprecated for _Create_ and _Update_ operations. */
			password?: string;
			/** Used for logging into a Kiosk or similar. */
			login_pin?: number;
			/** The permission settings that apply to this user. */
			permissions?: Record<string, TsheetsJsonValue>;
			/** A key/value map of customfield ids to the customfield items that are associated with the user. _Note: this property is present only if the Custom Fields Add-On is installed._ */
			customfields?: Record<string, TsheetsJsonValue>;
			/** Id of the user to update. */
			id?: number;
		}>;
	};
};

export type TsheetsOperationOutputs = {
	'currentUser.get':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItemFilters.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItemFilters.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItemFilters.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItemJobcodeFilters.list':
		| {
				results?: {
					customfielditem_jobcode_filters?: Record<
						string,
						{
							id?: number | null;
							last_modified?: string | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItemUserFilters.list':
		| {
				results?: {
					customfielditem_user_filters?: Record<
						string,
						{
							id?: number | null;
							type?: string | null;
							last_modified?: string | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItems.create':
		| {
				results?: {
					customfielditems?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							customfield_id?: number | null;
							active?: boolean | null;
							short_code?: string | null;
							name?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					customfields?: Record<
						string,
						{
							id?: number | null;
							required?: boolean | null;
							type?: string | null;
							ui_preference?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItems.list':
		| {
				results?: {
					customfielditems?: Record<
						string,
						{
							id?: number | null;
							customfield_id?: number | null;
							active?: boolean | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					customfields?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							required?: boolean | null;
							applies_to?: string | null;
							type?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							ui_preference?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							show_to_all?: boolean | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFieldItems.update':
		| {
				results?: {
					customfielditems?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							customfield_id?: number | null;
							active?: boolean | null;
							short_code?: string | null;
							name?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					customfields?: Record<
						string,
						{
							id?: number | null;
							required?: boolean | null;
							type?: string | null;
							ui_preference?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							show_to_all?: boolean | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFields.create':
		| {
				results?: {
					customfields?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							name?: string | null;
							required?: boolean | null;
							active?: boolean | null;
							applies_to?: string | null;
							type?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							show_to_all?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							ui_preference?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFields.list':
		| {
				results?: {
					customfields?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							required?: boolean | null;
							applies_to?: string | null;
							type?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							ui_preference?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							show_to_all?: boolean | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customFields.update':
		| {
				results?: {
					customfields?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							name?: string | null;
							required?: boolean | null;
							active?: boolean | null;
							applies_to?: string | null;
							type?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							show_to_all?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							ui_preference?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'deletedTimesheets.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'effectiveSettings.list':
		| {
				results?: {
					effective_settings?: {
						general?: {
							settings?: {
								calculate_overtime?: string | null;
								clockout_override?: number | null;
								clockout_override_hours?: number | null;
								clockout_override_notify_admin?: number | null;
								clockout_override_notify_mgrs?: number | null;
								daily_doubletime?: string | null;
								daily_overtime?: string | null;
								daily_regular_hours?: number | null;
								date_locale?: string | null;
								emp_panel?: number | null;
								emp_panel_email?: string | null;
								emp_panel_passwd?: string | null;
								emp_panel_tz?: string | null;
								employee_pto_entry?: number | null;
								enable_timesheet_notes?: string | null;
								hide_working_time?: string | null;
								jc_label?: string | null;
								lunch_deduct?: number | null;
								lunch_length?: number | null;
								lunch_threshold?: number | null;
								max_customfielditems?: string | null;
								max_jobcodes?: string | null;
								parent_clockin_display?: number | null;
								payroll_end_date?: string | null;
								payroll_first_end_day?: string | null;
								payroll_last_end_day?: string | null;
								payroll_month_end_day?: string | null;
								payroll_type?: string | null;
								pto_entry?: number | null;
								pto_overtime?: number | null;
								simple_clockin?: number | null;
								time_format?: number | null;
								timecard_fields?: string | null;
								timeclock_label?: string | null;
								timesheet_edit_notes_for_all_users?: number | null;
								timesheet_notes_notify_admin?: number | null;
								timesheet_notes_notify_mgrs?: number | null;
								timesheet_notes_required?: number | null;
								tz?: string | null;
								week_start?: number | null;
								weekly_regular_hours?: string | null;
							} | null;
							last_modified?: string | null;
						} | null;
						alerts?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						approvals?: {
							settings?: {
								installed?: string | null;
							} | null;
							last_modified?: string | null;
						} | null;
						breaks?: {
							settings?: {
								hide_pre_clockout_option?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						dcaa?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						dialin?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						files?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						invoicing?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						mobile_app_integrations?: {
							settings?: {
								installed?: number | null;
								apps?: string | null;
							} | null;
							last_modified?: string | null;
						} | null;
						mobile_app_settings?: {
							settings?: {
								installed?: number | null;
								location_tracking?: string | null;
								mandatory_location_services?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						reminders?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						quickbooks?: {
							settings?: {
								installed?: string | null;
								connector?: string | null;
								two_way_sync_enabled_for_user?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						restapi?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						rounding?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						schedule?: {
							settings?: {
								installed?: string | null;
								business_hours_end?: string | null;
								business_hours_start?: string | null;
								manage_schedule_permission?: string | null;
								trial_expiration_date?: string | null;
								view_schedule_permission?: string | null;
								employee_view?: string | null;
								manager_view?: string | null;
							} | null;
							last_modified?: string | null;
						} | null;
						sms?: {
							settings?: {
								installed?: number | null;
								email_notify?: string | null;
								mobile_number?: string | null;
								sms_notify?: string | null;
							} | null;
							last_modified?: string | null;
						} | null;
						sounds?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						customfields?: {
							settings?: {
								maximum_allowed_timesheet_custom_fields?: number | null;
								installed?: string | null;
							} | null;
							last_modified?: string | null;
						} | null;
						time_entry?: {
							settings?: {
								installed?: number | null;
								time_entry_method?: string | null;
								mtc_format_time_display?: string | null;
								time_entry?: number | null;
								timecard?: number | null;
								weekly_timecard?: number | null;
								timecard_daily?: number | null;
								timesheet_edit?: number | null;
								timesheet_map?: number | null;
								pto_entry?: number | null;
								timesheet_list_date_range_selection?: string | null;
								timesheet_list_show_days_with_no_time?: number | null;
								timesheet_list_wrap_text?: number | null;
								timesheet_list_column_selection?: string | null;
								timesheet_list_bottomless_scroll?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						toodledo?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						twitter?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						xero?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
						zenpayroll?: {
							settings?: {
								installed?: number | null;
							} | null;
							last_modified?: string | null;
						} | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'estimateItems.create':
		| {
				results?: {
					estimate_items?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							estimated_seconds?: number | null;
							estimate_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							type?: string | null;
							type_id?: number | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					estimates?: Record<
						string,
						{
							id?: number | null;
							project_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							estimate_by?: string | null;
							estimate_by__id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'estimateItems.list':
		| {
				results?: {
					estimate_items?: Record<
						string,
						{
							id?: number | null;
							estimated_seconds?: number | null;
							estimate_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							type?: string | null;
							type_id?: number | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					estimates?: Record<
						string,
						{
							id?: number | null;
							project_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							estimate_by?: string | null;
							estimate_by__id?: number | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'estimateItems.update':
		| {
				results?: {
					estimate_items?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							estimated_seconds?: number | null;
							estimate_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							type?: string | null;
							type_id?: number | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					estimates?: Record<
						string,
						{
							id?: number | null;
							project_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							estimate_by?: string | null;
							estimate_by__id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'estimates.create':
		| {
				results?: {
					estimates?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							project_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							estimate_by?: string | null;
							estimate_by__id?: number | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<TsheetsJsonValue> | null;
							} | null;
						}
					> | null;
					customfields?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							required?: number | null;
							applies_to?: string | null;
							type?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							ui_preference?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							show_to_all?: boolean | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'estimates.list':
		| {
				results?: {
					estimates?: Record<
						string,
						{
							id?: number | null;
							project_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							estimate_by?: string | null;
							estimate_by__id?: number | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
					customfields?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							name?: string | null;
							short_code?: string | null;
							required?: number | null;
							applies_to?: string | null;
							type?: string | null;
							regex_filter?: string | null;
							last_modified?: string | null;
							created?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							ui_preference?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'estimates.update':
		| {
				results?: {
					estimates?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							project_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							estimate_by?: string | null;
							estimate_by__id?: number | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<TsheetsJsonValue> | null;
							} | null;
						}
					> | null;
					customfields?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							required?: number | null;
							applies_to?: string | null;
							type?: string | null;
							short_code?: string | null;
							regex_filter?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							ui_preference?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							show_to_all?: boolean | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'files.delete':
		| {
				results?: {
					files?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'files.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'files.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'geofenceConfigs.list':
		| {
				results?: {
					geofence_configs?: Record<
						string,
						{
							id?: number | null;
							type?: string | null;
							type_id?: number | null;
							active?: boolean | null;
							enabled?: boolean | null;
							radius?: number | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					locations?: Record<
						string,
						{
							id?: number | null;
							addr1?: string | null;
							addr2?: string | null;
							city?: string | null;
							state?: string | null;
							zip?: string | null;
							country?: string | null;
							active?: boolean | null;
							latitude?: number | null;
							longitude?: number | null;
							place_id?: string | null;
							place_id_hash?: string | null;
							label?: string | null;
							notes?: string | null;
							geocoding_status?: string | null;
							created?: string | null;
							last_modified?: string | null;
							linked_objects?: Record<string, TsheetsJsonValue> | null;
							geofence_config_id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'invitations.create':
		| {
				results?: {
					invites?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobcodeAssignments.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobcodeAssignments.delete':
		| {
				results?: {
					jobcode_assignments?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							_status_extra?: TsheetsJsonValue | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobcodeAssignments.list':
		| {
				results?: {
					jobcode_assignments?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							jobcode_id?: number | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							locations?: Array<TsheetsJsonValue> | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobcodes.create':
		| {
				results?: {
					jobcodes?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							connect_with_quickbooks?: boolean | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							connect_with_quickbooks?: boolean | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobcodes.list':
		| {
				results?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							locations?: Array<TsheetsJsonValue> | null;
							connect_with_quickbooks?: boolean | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobcodes.update':
		| {
				results?: {
					jobcodes?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							connect_with_quickbooks?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							connect_with_quickbooks?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'lastModified.list':
		| {
				results?: {
					last_modified_timestamps?: {
						current_user?: string | null;
						customfields?: string | null;
						customfielditems?: string | null;
						effective_settings?: string | null;
						geolocations?: string | null;
						jobcodes?: string | null;
						jobcode_assignments?: string | null;
						timesheets?: string | null;
						timesheets_deleted?: string | null;
						users?: string | null;
						reminders?: string | null;
						locations?: string | null;
						geofence_configs?: string | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locationMaps.list':
		| {
				results?: {
					locations_map?: Record<
						string,
						{
							id?: number | null;
							x_table?: string | null;
							x_id?: number | null;
							location_id?: number | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					locations?: Record<
						string,
						{
							id?: number | null;
							addr1?: string | null;
							addr2?: string | null;
							city?: string | null;
							state?: string | null;
							zip?: string | null;
							formatted_address?: string | null;
							country?: string | null;
							active?: boolean | null;
							latitude?: number | null;
							longitude?: number | null;
							place_id?: string | null;
							place_id_hash?: string | null;
							label?: string | null;
							notes?: string | null;
							geocoding_status?: string | null;
							created?: string | null;
							last_modified?: string | null;
							linked_objects?: {
								jobcodes?: Array<number> | null;
							} | null;
							geofence_config_id?: number | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.create':
		| {
				results?: {
					locations?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							addr1?: string | null;
							addr2?: string | null;
							city?: string | null;
							state?: string | null;
							zip?: string | null;
							formatted_address?: string | null;
							country?: string | null;
							active?: boolean | null;
							latitude?: number | null;
							longitude?: number | null;
							place_id?: string | null;
							place_id_hash?: string | null;
							label?: string | null;
							notes?: string | null;
							geocoding_status?: string | null;
							created?: string | null;
							last_modified?: string | null;
							linked_objects?: {
								jobcodes?: Array<number> | null;
							} | null;
							geofence_config_id?: TsheetsJsonValue | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							type?: string | null;
							billable?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							created?: string | null;
							last_modified?: string | null;
							has_children?: boolean | null;
							required_customfields?: Array<number> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							locations?: Array<number> | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.list':
		| {
				results?: {
					locations?: Record<
						string,
						{
							id?: number | null;
							addr1?: string | null;
							addr2?: string | null;
							city?: string | null;
							state?: string | null;
							zip?: string | null;
							country?: string | null;
							formatted_address?: string | null;
							active?: boolean | null;
							latitude?: number | null;
							longitude?: number | null;
							place_id?: string | null;
							place_id_hash?: string | null;
							label?: string | null;
							notes?: string | null;
							geocoding_status?: string | null;
							created?: string | null;
							last_modified?: string | null;
							linked_objects?: {
								jobcodes?: Array<number> | null;
							} | null;
							geofence_config_id?: TsheetsJsonValue | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							type?: string | null;
							billable?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							created?: string | null;
							last_modified?: string | null;
							has_children?: boolean | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							locations?: Array<number> | null;
						}
					> | null;
					geofence_configs?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							type?: string | null;
							type_id?: number | null;
							enabled?: boolean | null;
							radius?: number | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.update':
		| {
				results?: {
					locations?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							addr1?: string | null;
							addr2?: string | null;
							city?: string | null;
							state?: string | null;
							zip?: string | null;
							formatted_address?: string | null;
							country?: string | null;
							active?: boolean | null;
							latitude?: number | null;
							longitude?: number | null;
							place_id?: string | null;
							place_id_hash?: string | null;
							label?: string | null;
							notes?: string | null;
							geocoding_status?: string | null;
							created?: string | null;
							last_modified?: string | null;
							linked_objects?: Record<string, TsheetsJsonValue> | null;
							geofence_config_id?: TsheetsJsonValue | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							type?: string | null;
							billable?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							created?: string | null;
							last_modified?: string | null;
							has_children?: boolean | null;
							required_customfields?: Array<number> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							locations?: Array<TsheetsJsonValue> | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'managedClients.list':
		| {
				results?: {
					managed_clients?: Record<
						string,
						{
							id?: string | null;
							company_url?: string | null;
							company_name?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					more?: boolean | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notifications.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notifications.delete':
		| {
				results?: {
					notifications?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notifications.list':
		| {
				results?: {
					notifications?: Record<
						string,
						{
							id?: number | null;
							msg_tracking_id?: string | null;
							user_id?: number | null;
							message?: string | null;
							method?: string | null;
							delivery_time?: string | null;
							created?: string | null;
							precheck?: string | null;
						}
					> | null;
					more?: boolean | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivities.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivityReadTimes.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivityReadTimes.list':
		| {
				results?: {
					project_activity_read_times?: Record<
						string,
						{
							id?: number | null;
							project_id?: number | null;
							user_id?: number | null;
							latest_read_time?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivityReadTimes.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivityReplies.create':
		| {
				results?: {
					project_activity_replies?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							project_activity_id?: number | null;
							user_id?: number | null;
							note?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							mentions?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activities?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							display_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							pronouns?: string | null;
							mobile_number?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								view_projects?: boolean | null;
								manage_projects?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
					project_activities?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							project_id?: number | null;
							activity_type?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							unread_replies_count?: number | null;
							following?: boolean | null;
							project_activity_metadata?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activity_replies?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivityReplies.list':
		| {
				results?: {
					project_activity_replies?: Record<
						string,
						{
							id?: number | null;
							project_activity_id?: number | null;
							user_id?: number | null;
							note?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							mentions?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activities?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							display_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							pronouns?: string | null;
							mobile_number?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								view_projects?: boolean | null;
								manage_projects?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
					project_activities?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							project_id?: number | null;
							activity_type?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							unread_replies_count?: number | null;
							following?: boolean | null;
							project_activity_metadata?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activity_replies?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectActivityReplies.update':
		| {
				results?: {
					project_activity_replies?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							project_activity_id?: number | null;
							user_id?: number | null;
							note?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							mentions?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activities?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							display_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							pronouns?: string | null;
							mobile_number?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								view_projects?: boolean | null;
								manage_projects?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
					project_activities?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							project_id?: number | null;
							activity_type?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							unread_replies_count?: number | null;
							following?: boolean | null;
							project_activity_metadata?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activity_replies?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectNotes.create':
		| {
				results?: {
					project_notes?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							project_id?: number | null;
							user_id?: number | null;
							note?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							mentions?: Array<TsheetsJsonValue> | null;
							files?: Array<number> | null;
							linked_objects?: {
								project_activities?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							display_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							pronouns?: string | null;
							mobile_number?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								view_projects?: boolean | null;
								manage_projects?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<number> | null;
							} | null;
						}
					> | null;
					project_activities?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							project_id?: number | null;
							activity_type?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							unread_replies_count?: number | null;
							following?: boolean | null;
							project_activity_metadata?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_notes?: Array<number> | null;
							} | null;
						}
					> | null;
					files?: Record<
						string,
						{
							id?: number | null;
							uploaded_by_user_id?: number | null;
							file_name?: string | null;
							active?: boolean | null;
							size?: number | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								projects?: Array<number> | null;
								project_notes?: Array<number> | null;
							} | null;
							meta_data?: {
								image_rotation?: string | null;
							} | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectNotes.list':
		| {
				results?: {
					project_notes?: Record<
						string,
						{
							id?: number | null;
							project_id?: number | null;
							user_id?: number | null;
							note?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							mentions?: Array<TsheetsJsonValue> | null;
							files?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_activities?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							display_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							pronouns?: string | null;
							mobile_number?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								view_projects?: boolean | null;
								manage_projects?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<number> | null;
							} | null;
						}
					> | null;
					project_activities?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							project_id?: number | null;
							activity_type?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							unread_replies_count?: number | null;
							following?: boolean | null;
							project_activity_metadata?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_notes?: Array<number> | null;
							} | null;
						}
					> | null;
					files?: Record<
						string,
						{
							id?: number | null;
							uploaded_by_user_id?: number | null;
							file_name?: string | null;
							active?: boolean | null;
							size?: number | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								projects?: Array<number> | null;
								project_notes?: Array<number> | null;
							} | null;
							meta_data?: {
								image_rotation?: string | null;
							} | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectNotes.update':
		| {
				results?: {
					project_notes?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							project_id?: number | null;
							user_id?: number | null;
							note?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							mentions?: Array<TsheetsJsonValue> | null;
							files?: Array<number> | null;
							linked_objects?: {
								project_activities?: Array<number> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							display_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							pronouns?: string | null;
							mobile_number?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								view_projects?: boolean | null;
								manage_projects?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<number> | null;
							} | null;
						}
					> | null;
					project_activities?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							project_id?: number | null;
							activity_type?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
							unread_replies_count?: number | null;
							following?: boolean | null;
							project_activity_metadata?: Array<TsheetsJsonValue> | null;
							linked_objects?: {
								project_notes?: Array<number> | null;
							} | null;
						}
					> | null;
					files?: Record<
						string,
						{
							id?: number | null;
							uploaded_by_user_id?: number | null;
							file_name?: string | null;
							active?: boolean | null;
							size?: number | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								projects?: Array<number> | null;
								project_notes?: Array<number> | null;
							} | null;
							meta_data?: {
								image_rotation?: string | null;
							} | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.create':
		| {
				results?: {
					projects?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<TsheetsJsonValue> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							type?: string | null;
							billable?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							created?: string | null;
							last_modified?: string | null;
							has_children?: boolean | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							locations?: Array<TsheetsJsonValue> | null;
							geofence_config_id?: TsheetsJsonValue | null;
							project_id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.list':
		| {
				results?: {
					projects?: Record<
						string,
						{
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<TsheetsJsonValue> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							type?: string | null;
							billable?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							created?: string | null;
							last_modified?: string | null;
							has_children?: boolean | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							locations?: Array<TsheetsJsonValue> | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.update':
		| {
				results?: {
					projects?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							jobcode_id?: number | null;
							parent_jobcode_id?: number | null;
							name?: string | null;
							status?: string | null;
							description?: string | null;
							start_date?: string | null;
							due_date?: string | null;
							completed_date?: string | null;
							active?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							linked_objects?: {
								notes_read_times?: Array<TsheetsJsonValue> | null;
							} | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							type?: string | null;
							billable?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							created?: string | null;
							last_modified?: string | null;
							has_children?: boolean | null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							locations?: Array<TsheetsJsonValue> | null;
							geofence_config_id?: TsheetsJsonValue | null;
							project_id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reminders.create':
		| {
				results?: {
					reminders?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							user_id?: number | null;
							reminder_type?: string | null;
							due_time?: string | null;
							due_days_of_week?: string | null;
							distribution_methods?: string | null;
							active?: boolean | null;
							enabled?: boolean | null;
							id?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reminders.list':
		| {
				results?: {
					reminders?: Record<
						string,
						{
							id?: number | null;
							reminder_type?: string | null;
							due_time?: string | null;
							due_days_of_week?: string | null;
							distribution_methods?: string | null;
							active?: boolean | null;
							enabled?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							user_id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reminders.update':
		| {
				results?: {
					reminders?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							reminder_type?: string | null;
							due_time?: string | null;
							due_days_of_week?: string | null;
							distribution_methods?: string | null;
							active?: boolean | null;
							enabled?: boolean | null;
							last_modified?: string | null;
							created?: string | null;
							user_id?: number | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.currentTotals':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.payroll':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.payrollByJobcode':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.project':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.projectEstimate':
		| {
				results?:
					| (
							| Record<string, TsheetsJsonValue>
							| Array<Record<string, TsheetsJsonValue>>
					  )
					| null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.projectEstimateDetail':
		| {
				results?:
					| (
							| Record<string, TsheetsJsonValue>
							| Array<Record<string, TsheetsJsonValue>>
					  )
					| null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleCalendars.list':
		| {
				results?: {
					schedule_calendars?: Record<
						string,
						{
							id?: number | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequestEntries.create':
		| {
				results?: {
					time_off_request_entries?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							time_off_request_id?: number | null;
							status?: string | null;
							approver_user_id?: number | null;
							date?: string | null;
							entry_method?: string | null;
							duration?: number | null;
							start_time?: string | null;
							end_time?: string | null;
							tz_string?: string | null;
							jobcode_id?: number | null;
							user_id?: number | null;
							approved_timesheet_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					time_off_requests?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							time_off_request_notes?: Array<number> | null;
							time_off_request_entries?: Array<number> | null;
							status?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							payroll_id?: number | null;
							hire_date?: string | null;
							term_date?: string | null;
							job_title?: string | null;
							gender?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							mobile_number?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequestEntries.list':
		| {
				results?: {
					time_off_request_entries?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							status?: string | null;
							approver_user_id?: number | null;
							date?: string | null;
							entry_method?: string | null;
							duration?: number | null;
							start_time?: string | null;
							end_time?: string | null;
							tz_string?: string | null;
							jobcode_id?: number | null;
							user_id?: number | null;
							approved_timesheet_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					time_off_requests?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							time_off_request_notes?: Array<number> | null;
							time_off_request_entries?: Array<number> | null;
							status?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							payroll_id?: number | null;
							hire_date?: string | null;
							term_date?: string | null;
							job_title?: string | null;
							gender?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							mobile_number?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequestEntries.update':
		| {
				results?: {
					time_off_request_entries?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							time_off_request_id?: number | null;
							status?: string | null;
							approver_user_id?: number | null;
							date?: string | null;
							entry_method?: string | null;
							duration?: number | null;
							start_time?: string | null;
							end_time?: string | null;
							tz_string?: string | null;
							jobcode_id?: number | null;
							user_id?: number | null;
							approved_timesheet_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					time_off_requests?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							time_off_request_notes?: Array<number> | null;
							time_off_request_entries?: Array<number> | null;
							status?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
						}
					> | null;
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							payroll_id?: number | null;
							hire_date?: string | null;
							term_date?: string | null;
							job_title?: string | null;
							gender?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							mobile_number?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.create':
		| {
				results?: {
					time_off_requests?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							user_id?: number | null;
							time_off_request_notes?: Array<number> | null;
							time_off_request_entries?: Array<number> | null;
							status?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							payroll_id?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							job_title?: string | null;
							gender?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							mobile_number?: string | null;
						}
					> | null;
					time_off_request_notes?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							user_id?: number | null;
							active?: boolean | null;
							note?: string | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					time_off_request_entries?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							status?: string | null;
							approver_user_id?: number | null;
							date?: string | null;
							entry_method?: string | null;
							duration?: number | null;
							start_time?: string | null;
							end_time?: string | null;
							tz_string?: string | null;
							jobcode_id?: number | null;
							user_id?: number | null;
							approved_timesheet_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.list':
		| {
				results?: {
					time_off_requests?: Record<
						string,
						{
							id?: number | null;
							user_id?: number | null;
							time_off_request_notes?: Array<number> | null;
							time_off_request_entries?: Array<number> | null;
							status?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							payroll_id?: number | null;
							hire_date?: string | null;
							term_date?: string | null;
							job_title?: string | null;
							gender?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							mobile_number?: string | null;
						}
					> | null;
					time_off_request_notes?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							user_id?: number | null;
							active?: boolean | null;
							note?: string | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					time_off_request_entries?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							status?: string | null;
							approver_user_id?: number | null;
							date?: string | null;
							entry_method?: string | null;
							duration?: number | null;
							start_time?: string | null;
							end_time?: string | null;
							tz_string?: string | null;
							jobcode_id?: number | null;
							user_id?: number | null;
							approved_timesheet_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOffRequests.update':
		| {
				results?: {
					time_off_requests?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: number | null;
							user_id?: number | null;
							time_off_request_notes?: Array<number> | null;
							time_off_request_entries?: Array<number> | null;
							status?: string | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
				supplemental_data?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							payroll_id?: number | null;
							hire_date?: string | null;
							term_date?: string | null;
							job_title?: string | null;
							gender?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							mobile_number?: string | null;
						}
					> | null;
					time_off_request_notes?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							user_id?: number | null;
							active?: boolean | null;
							note?: string | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
					time_off_request_entries?: Record<
						string,
						{
							id?: number | null;
							time_off_request_id?: number | null;
							status?: string | null;
							approver_user_id?: number | null;
							date?: string | null;
							entry_method?: string | null;
							duration?: number | null;
							start_time?: string | null;
							end_time?: string | null;
							jobcode_id?: number | null;
							user_id?: number | null;
							approved_timesheet_id?: number | null;
							active?: boolean | null;
							created?: string | null;
							last_modified?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.delete':
		| {
				results?: {
					timesheets?: Record<
						string,
						{
							_status_code?: number | null;
							_status_message?: string | null;
							id?: string | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.list':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.create':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.list':
		| {
				results?: {
					users?: Record<
						string,
						{
							id?: number | null;
							first_name?: string | null;
							last_name?: string | null;
							group_id?: number | null;
							active?: boolean | null;
							employee_number?: number | null;
							salaried?: boolean | null;
							exempt?: boolean | null;
							username?: string | null;
							email?: string | null;
							email_verified?: boolean | null;
							payroll_id?: string | null;
							mobile_number?: string | null;
							hire_date?: string | null;
							term_date?: string | null;
							last_modified?: string | null;
							last_active?: string | null;
							created?: string | null;
							client_url?: string | null;
							company_name?: string | null;
							profile_image_url?: string | null;
							display_name?: string | null;
							pto_balances?: Record<string, number> | null;
							submitted_to?: string | null;
							approved_to?: string | null;
							manager_of_group_ids?: Array<TsheetsJsonValue> | null;
							require_password_change?: boolean | null;
							pay_rate?: number | null;
							pay_interval?: string | null;
							permissions?: {
								admin?: boolean | null;
								mobile?: boolean | null;
								status_box?: boolean | null;
								reports?: boolean | null;
								manage_timesheets?: boolean | null;
								manage_authorization?: boolean | null;
								manage_users?: boolean | null;
								manage_my_timesheets?: boolean | null;
								manage_jobcodes?: boolean | null;
								pin_login?: boolean | null;
								approve_timesheets?: boolean | null;
								manage_schedules?: boolean | null;
								external_access?: boolean | null;
								manage_my_schedule?: boolean | null;
								manage_company_schedules?: boolean | null;
								view_company_schedules?: boolean | null;
								view_group_schedules?: boolean | null;
								manage_no_schedules?: boolean | null;
								view_my_schedules?: boolean | null;
								time_tracking?: boolean | null;
							} | null;
							customfields?: string | null;
						}
					> | null;
				} | null;
				more?: boolean | null;
				supplemental_data?: {
					jobcodes?: Record<
						string,
						{
							id?: number | null;
							parent_id?: number | null;
							assigned_to_all?: boolean | null;
							billable?: boolean | null;
							active?: boolean | null;
							type?: string | null;
							has_children?: boolean | null;
							billable_rate?: number | null;
							short_code?: string | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							filtered_customfielditems?:
								| (string | Record<string, Array<number>>)
								| null;
							required_customfields?: Array<TsheetsJsonValue> | null;
							locations?: Array<TsheetsJsonValue> | null;
						}
					> | null;
					groups?: Record<
						string,
						{
							id?: number | null;
							active?: boolean | null;
							name?: string | null;
							last_modified?: string | null;
							created?: string | null;
							manager_ids?: Array<string> | null;
						}
					> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.update':
		| {
				results?: Record<string, TsheetsJsonValue> | null;
				more?: boolean | null;
				supplemental_data?: Record<string, TsheetsJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
