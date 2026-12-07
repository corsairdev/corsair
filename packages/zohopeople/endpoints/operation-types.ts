// Generated from the Zoho People API reference (https://www.zoho.com/people/api/v3/overview.html,
// fetched 2026-12-08); zohopeople-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type ZohoPeopleJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoPeopleJsonValue[]
	| { [key: string]: ZohoPeopleJsonValue | undefined };

export const ZOHOPEOPLE_OPERATION_IDS = [
	'attendance.createMany',
	'attendance.delete',
	'attendance.deleteMany',
	'attendance.get',
	'attendance.list',
	'attendance.update',
	'clients.deleteMany',
	'clients.get',
	'clients.list',
	'holidays.create',
	'holidays.delete',
	'holidays.get',
	'holidays.list',
	'holidays.update',
	'jobs.deleteMany',
	'jobs.get',
	'jobs.list',
	'jobs.updateStatus',
	'leaveGrants.cancel',
	'leaveGrants.create',
	'leaveGrants.delete',
	'leaveGrants.get',
	'leaveGrants.list',
	'leaveGrants.update',
	'leaves.cancel',
	'leaves.create',
	'leaves.delete',
	'leaves.get',
	'leaves.list',
	'leaves.update',
	'projects.deleteMany',
	'projects.get',
	'projects.list',
	'projects.updateStatus',
	'shiftMappings.create',
	'shiftMappings.delete',
	'shiftMappings.get',
	'shiftMappings.list',
	'shifts.listSchedules',
] as const;

export type ZohoPeopleOperationId = (typeof ZOHOPEOPLE_OPERATION_IDS)[number];

export type ZohoPeopleOperationInputs = {
	'attendance.createMany': {
		/** [Mandatory value] [{"employee_id":"HRM3","punch_in":"2025-09-22 10:00:00","punch_out":"2025-09-22 18:00:00"},{"employee_mail_id":"HRM2","punch_in":"2025-09-22 10:00:00"},{"employee_biometric_mapper_id":"HRM2","punch_in":"2025-09-22 10:00:00"}] */
		punch_details: Array<{
			employee_id?: string;
			employee_mail_id?: string;
			employee_biometric_mapper_id?: string;
			employee_zoho_id?: string;
			punch_in?: string;
			punch_out?: string;
		}>;
		/** [Mandatory value] yyyy-MM-dd HH:mm:ss */
		datetime_format: string;
		/** Timezone of entries stored/noted in biometric etc. Punch at 10:00 in Asia/Karachi is stored as 11:00 in Asia/Dhaka */
		entries_timezone?: string;
		/** Timezone of entries to be stored. Punch stored as 11:00 in Asia/Dhaka when pushed to people should be stored in Asia/Karachi. */
		storage_timezone?: string;
	};
	'attendance.delete': {
		entry_id: string;
		/** Only when origin day doesn't fall within current year */
		date?: string;
	};
	'attendance.deleteMany': {
		/** - */
		employee_zoho_id?: string;
		/** - */
		date?: string;
	};
	'attendance.get': {
		entry_id: string;
		/** Only when origin day doesn't fall within current year */
		date?: string;
	};
	'attendance.list': {
		/** Specify the employee email id for whom attendance entries needs to be fetched. Any one of the mentioned id is enough. */
		employee_email_id?: string;
		/** Specify the employee biometric id for whom attendance entries needs to be fetched. Any one of the mentioned id is enough. */
		employee_biometric_mapper_id?: string;
		/** Specify the employee id for whom attendance entries needs to be fetched. Any one of the mentioned id is enough. */
		employee_id?: string;
		/** Specify the employee zoho id for whom attendance entries needs to be fetched. Any one of the mentioned id is enough. */
		employee_zoho_id?: string;
		/** Either date or last_modified_within is enough. */
		from_date?: string;
		/** Either date or last_modified_within is enough. */
		to_date?: string;
		/** Fetch data added/modified within the mentioned minutes. Either date or last_modified_within is enough. */
		last_modified_within?: number;
		/** Groups entries based on dates. */
		group_entries_by_date?: boolean;
		/** Groups entries based on employee. When both group_entries_by_employee and group_entries_by_date is passed date grouping is done inside employee grouping */
		group_entries_by_employee?: boolean;
		/** Specify from which employee record the response should be fetched */
		offset?: number;
	};
	'attendance.update': {
		entry_id: string;
		/** only when origin day doesn't fall within current year */
		date?: string;
		/** "2025-09-22 10:00:00" in organization date and time format */
		punch_in?: string;
		/** "2025-09-22 10:00:00" in organization date and time format */
		punch_out?: string;
		punch_in_note?: string;
		punch_out_note?: string;
	};
	'clients.deleteMany': {
		/** [Mandatory] Specify the client Ids to be deleted Note: The maximum number of Ids allowed is 200. */
		client_ids: Array<string>;
	};
	'clients.get': {
		client_id: string;
		/** This key fetches whether there is delete permission for the individual record. */
		include_record_permissions?: boolean;
	};
	'clients.list': {
		/** Specify from which record the response should be fetched */
		offset?: number;
		/** Specify the number of records to be fetched. Maximum value is 200 */
		limit?: number;
		/** Specify the condition to get the clients whose names match the value given in 'search_match_type' */
		search_match_type?:
			| 'EQUAL'
			| 'NOT_EQUAL'
			| 'STARTS_WITH'
			| 'ENDS_WITH'
			| 'CONTAINS'
			| 'NOT_CONTAINS';
		/** Only the clients whose names match this value based on the condition given in 'search_match_type' will be listed ('search_match_type' must always accompany 'search_text' parameter) */
		search_text?: string;
	};
	'holidays.create': {
		/** name of the holiday */
		holiday_name: string;
		/** from date to be specified */
		from_date: string;
		/** to date to be specified */
		to_date: string;
		/** Json object with date and session details. format: {<date>:{"holiday_count":<1|0.5>, "session":<0|1|2>}} */
		days?: Record<string, ZohoPeopleJsonValue>;
		/** Array of location ids */
		employee_location_ids?: Array<string>;
		/** Array of shift ids */
		employee_shift_ids?: Array<string>;
		/** Boolean for opting location enforce option */
		apply_location_holidays_to_shift_employees?: boolean;
		/** holiday classification id */
		holiday_classification_id?: string;
		/** holiday description */
		description?: string;
		/** Json Object for email reminder format.: {"template": <string>, "lead_days":<1-30>} */
		email_reminder?: Record<string, ZohoPeopleJsonValue>;
		/** set true or false to notify via feeds */
		notify_via_feeds?: boolean;
		/** set true or false to reprocess already applied leaves for the day */
		recalculate_impacted_leaves?: boolean;
		/** set true or false if it is a restricted holiday */
		is_restricted_holiday?: boolean;
	};
	'holidays.delete': {
		holiday_id: string;
	};
	'holidays.get': {
		holiday_id: string;
	};
	'holidays.list': {
		/** from date to be specified */
		from_date?: string;
		/** to date to be specified */
		to_date?: string;
		/** Array of location ids */
		employee_location_ids?: Array<string>;
		/** Array of shift ids */
		employee_shift_ids?: Array<string>;
		/** Array of Holiday classification ids */
		holiday_classification_ids?: Array<string>;
		/** Start index of the record fetch */
		offset?: number;
		/** - */
		limit?: number;
	};
	'holidays.update': {
		holiday_id: string;
		/** name of the holiday */
		holiday_name?: string;
		/** from date to be specified */
		from_date?: string;
		/** to date to be specified */
		to_date?: string;
		/** Json object with date and session details. format: {<date>:{"holiday_count":<1|0.5>, "session":<0|1|2>}} */
		days?: Record<string, ZohoPeopleJsonValue>;
		/** Array of location ids */
		employee_location_ids?: Array<string>;
		/** Array of shift ids */
		employee_shift_ids?: Array<string>;
		/** Boolean for opting location enforce option */
		apply_location_holidays_to_shift_employees?: boolean;
		/** holiday classification id */
		holiday_classification_id?: string;
		/** holiday description */
		description?: string;
		/** Json Object for email reminder format.: {"template": <string>, "leave_days":<1-30>} */
		email_reminder?: Record<string, ZohoPeopleJsonValue>;
		/** set true or false to notify via feeds */
		notify_via_feeds?: boolean;
		/** set true or false to reprocess already applied leaves for the day */
		recalculate_impacted_leaves?: boolean;
		/** set true or false if it is a restricted holiday */
		is_restricted_holiday?: boolean;
	};
	'jobs.deleteMany': {
		/** [Mandatory] Specify the job Ids to be deleted Note: The maximum number of Ids allowed is 200. */
		job_ids: Array<string>;
	};
	'jobs.get': {
		job_id: string;
		/** Specify the format in which the dates should be provided */
		date_format?: string;
		/** To get the departments that are assigned to the job */
		include_departments?: boolean;
		/** Fetches the total hours logged for the jobs */
		include_logged_hours?: boolean;
	};
	'jobs.list': {
		/** Specify the users whose projects should be listed. The maximum number of Ids allowed is 10. */
		assigned_users?: Array<string>;
		/** Specify the users by whom the jobs are assigned. The maximum number of Ids allowed is 10. */
		owners?: Array<string>;
		/** Specify the client Ids. Maximum allowed is 1. */
		client_ids?: Array<string>;
		/** Specify the project Ids which the jobs are associated with. Maximum allowed is 1. */
		project_ids?: Array<string>;
		/** Specify the job status */
		job_status?: 'IN_PROGRESS' | 'COMPLETED';
		/** Specify the format in which the dates should be provided */
		date_format?: string;
		/** Fetches the number of users mapped to the jobs */
		include_user_count?: boolean;
		/** Fetches the total hours logged for the jobs */
		include_logged_hours?: boolean;
		/** Specify whether to include client details of jobs or not */
		include_client_details?: boolean;
		/** Specify from which record the response should be fetched */
		offset?: number;
		/** Specify the number of records to be fetched. The maximum value is 200 */
		limit?: number;
		/** Only the jobs whose names match this value based on the condition given in 'search_match_type' will be listed ('search_match_type' must always accompany 'search_text' parameter) */
		search_text?: string;
		/** Specify the condition to get the jobs whose names match the value given in 'search_match_type' */
		search_match_type?:
			| 'EQUAL'
			| 'NOT_EQUAL'
			| 'STARTS_WITH'
			| 'ENDS_WITH'
			| 'CONTAINS'
			| 'NOT_CONTAINS';
	};
	'jobs.updateStatus': {
		job_id: string;
		/** Specify the job status */
		job_status?: 'IN_PROGRESS' | 'COMPLETED';
	};
	'leaveGrants.cancel': {
		record_id: string;
	};
	'leaveGrants.create': {
		/** erecno of employee */
		employee_zoho_id?: string;
		/** id of grant leave type */
		leave_type_id?: string;
		/** no. of days/ hours */
		grant_count?: number;
		/** Effective from date for grant request */
		effective_from_date?: string;
		/** grant request reason */
		reason?: string;
		/** {"file_id": <file id>, "source": <file source>, "file_name": <file name>} */
		supporting_document?: Record<string, ZohoPeopleJsonValue>;
	};
	'leaveGrants.delete': {
		record_id: string;
	};
	'leaveGrants.get': {
		record_id: string;
	};
	'leaveGrants.list': {
		/** From date to be specified */
		from_date?: string;
		/** To date to be specified */
		to_date?: string;
		/** Array of leave type ids */
		leave_type_ids?: Array<string>;
		/** Array of employee erecnos */
		employee_zoho_ids?: Array<string>;
		/** Array of department ids */
		employee_department_ids?: Array<string>;
		/** Array of location ids */
		employee_location_ids?: Array<string>;
		/** Approval status of records */
		approval_status?:
			| 'APPROVED'
			| 'PENDING'
			| 'REJECTED'
			| 'CANCELLED'
			| 'CANCEL_PENDING'
			| 'ALL';
		/** MINE - Fetches only my data SUBORDINATES - Fetches all reportees under the employee DIRECT_SUBORDINATES - Fetches only direct reportees under the employee MINE,SUBORDINATES - Fetches both mydata and all the reportees data ALL - Fetches all applicable data */
		data_select?:
			| 'MINE'
			| 'SUBORDINATES'
			| 'DIRECT_SUBORDINATES'
			| 'MINE,SUBORDINATES'
			| 'ALL';
		/** Sort based on effective date/ leave type/ employee - should be appended in front for descending order */
		sort?: string;
		/** Start index of the record fetch */
		offset?: number;
		/** Limit of leave grant requests to be fetched */
		limit?: number;
	};
	'leaveGrants.update': {
		record_id: string;
		/** erecno of employee */
		employee_zoho_id?: string;
		/** id of grant leave type */
		leave_type_id?: string;
		/** no. of days/ hours */
		grant_count?: number;
		/** Effective from date for grant request */
		effective_from_date?: string;
		/** grant request reason */
		reason?: string;
		/** {"file_id": <file id>, "source": <file source>, "file_name": <file name>} */
		supporting_document?: Record<string, ZohoPeopleJsonValue>;
	};
	'leaves.cancel': {
		record_id: string;
		/** leave cancel reason */
		reason?: string;
	};
	'leaves.create': {
		/** The 'erecno' field value which represents the employee's unique record identifier */
		employee_zoho_id?: string;
		/** Mail ID of the employee */
		employee_email_id?: string;
		/** Employee id of the employee */
		employee_id?: string;
		/** ID of the leave type */
		leave_type_id: string;
		/** From date */
		from_date: string;
		/** To date */
		to_date: string;
		/** Leave request reason */
		reason?: string;
		/** Leave applied in days or hours */
		unit: 'Days' | 'Hours';
		/** {<date>: {"leave_count":<count>, "session":<session>, "start_time":<start time>, "end_time":<end time>}} */
		days?: Record<string, ZohoPeopleJsonValue>;
		/** erecno of the approver (in case where employees have to choose the approver) */
		approver_id?: string;
	};
	'leaves.delete': {
		record_id: string;
	};
	'leaves.get': {
		record_id: string;
	};
	'leaves.list': {
		/** From date to be specified */
		from_date: string;
		/** To date to be specified */
		to_date: string;
		/** Array of employee erecnos */
		employee_zoho_ids?: Array<string>;
		/** Array of department ids */
		employee_department_ids?: Array<string>;
		/** Array of location ids */
		employee_location_ids?: Array<string>;
		/** Array with values ACTIVE_USERS|ACTIVE_EMPLOYEE_PROFILES|EX_EMPLOYEES|LOGIN_DISABLED */
		employee_status?: Array<string>;
		/** Array of leave type ids */
		leave_type_ids?: Array<string>;
		/** Array with values PAID|UNPAID|ON_DUTY|RESTRICTED_HOLIDAY|COMPENSATORY_OFF */
		type_of_leave?: Array<string>;
		/** Approval status of records */
		approval_status?:
			| 'APPROVED'
			| 'PENDING'
			| 'REJECTED'
			| 'CANCELLED'
			| 'CANCEL_PENDING'
			| 'ALL';
		/** MINE - Fetches only my data SUBORDINATES - Fetches all reportees under the employee DIRECT_SUBORDINATES - Fetches only direct reportees under the employee MINE,SUBORDINATES - Fetches both my data and all the reportees data ALL - Fetches all applicable data */
		data_select?:
			| 'MINE'
			| 'SUBORDINATES'
			| 'DIRECT_SUBORDINATES'
			| 'MINE,SUBORDINATES'
			| 'ALL';
		/** Start index of the record fetch */
		offset?: number;
		limit?: number;
		/** Sort based on leave type/ employee/ from date/ to date - should be appended in front for descending order */
		sort?: string;
	};
	'leaves.update': {
		record_id: string;
		/** erecno of the employee */
		employee_zoho_id: string;
		/** Id of the leave type */
		leave_type_id: string;
		/** from date */
		from_date: string;
		/** to date */
		to_date: string;
		/** leave request reason */
		reason?: string;
		/** leave applied in days or hours */
		unit: 'Days' | 'Hours';
		/** {<date>: {"leave_count":<count>, "session":<session>, "start_time":<start time>, "end_time":<end time>}} */
		days?: Record<string, ZohoPeopleJsonValue>;
		/** erecno of the approver (in case where employees have to choose the approver) */
		approver_id?: string;
	};
	'projects.deleteMany': {
		/** Specify the project Ids to be deleted Note: The maximum number of Ids allowed is 200. */
		project_Ids: Array<string>;
	};
	'projects.get': {
		project_id: string;
		/** To get the departments that are assigned to the project */
		include_departments?: boolean;
		/** Fetches the number of jobs mapped to the project */
		include_job_count?: boolean;
		/** Fetches the number of users assigned to the project */
		include_user_count?: boolean;
	};
	'projects.list': {
		/** Specify the users whose projects should be listed. The maximum number of Ids allowed is 10. */
		assigned_users?: Array<string>;
		/** Specify the client Ids to get the projects associated with it. The maximum number of Ids allowed is 10. */
		client_ids?: Array<string>;
		/** Specify the project status */
		project_status?: 'IN_PROGRESS' | 'COMPLETED';
		/** Specify the project heads. The maximum number of Ids allowed is 10. */
		project_heads?: Array<string>;
		/** Specify the project managers. The maximum number of Ids allowed is 10. */
		project_managers?: Array<string>;
		/** Only the projects whose names match this value based on the condition given in 'search_match_type' will be listed ('search_match_type' must always accompany 'search_text' parameter) */
		search_text?: string;
		/** Specify the condition to get the projects whose names match the value given in 'search_match_type' */
		search_match_type?:
			| 'EQUAL'
			| 'NOT_EQUAL'
			| 'STARTS_WITH'
			| 'ENDS_WITH'
			| 'CONTAINS'
			| 'NOT_CONTAINS';
		/** Fetches the number of jobs mapped to the project */
		include_job_count?: boolean;
		/** Fetches the number of users assigned to the project */
		include_user_count?: boolean;
		/** Specify from which record the response should be fetched */
		offset?: number;
		/** Specify the number of records to be fetched. The maximum value is 200 */
		limit?: number;
	};
	'projects.updateStatus': {
		project_id: string;
		/** Specify the status to be marked */
		project_status: 'IN_PROGRESS' | 'COMPLETED';
	};
	'shiftMappings.create': {
		employee_id?: string;
		/** Mandatory */
		update_from_date?: string;
		update_to_date?: string;
		/** Updates shift without considering conflicts with existing shift mapping */
		shift_name?: string;
		shift_id?: string;
		/** Map's shift ignoring conflicts with existing shift mapping */
		ignore_conflict?: string;
		/** Updates attendance data based on new shift */
		update_attendance?: string;
		description?: string;
		/** employee_zoho_id of the approver. Applicable only "Allow employees to choose the approver" is enabled in approval configuration */
		approver?: string;
	};
	'shiftMappings.delete': {
		map_id: string;
		employee_id?: string;
		/** Mandatory */
		update_from_date?: string;
		update_to_date?: string;
		/** Updates shift without considering conflicts with existing shift mapping */
		shift_name?: string;
		shift_id?: string;
		/** Map's shift ignoring conflicts with existing shift mapping */
		ignore_conflict?: string;
		/** Updates attendance data based on new shift */
		update_attendance?: string;
		description?: string;
		/** employee_zoho_id of the approver. Applicable only "Allow employees to choose the approver" is enabled in approval configuration */
		approver?: string;
	};
	'shiftMappings.get': {
		map_id: string;
	};
	'shiftMappings.list': {
		/** - */
		employee_zoho_id?: string;
		/** Mandatory */
		from_date?: string;
		/** Mandatory */
		to_date?: string;
		/** Offset for number of employee reocrds */
		offset?: number;
	};
	'shifts.listSchedules': {
		employee_email_id?: string;
		employee_biometric_mapper_id?: string;
		employee_id?: string;
		/** Mandatory */
		from_date?: string;
		/** Mandatory */
		to_date?: string;
	};
};

export type ZohoPeopleOperationOutputs = {
	'attendance.createMany': {
		data?: {
			maximum_entry_date?: string | null;
			total_count?: number | null;
			success_count?: number | null;
			minimmun_entry_date?: string | null;
			skipped_empolyee_info?: Array<ZohoPeopleJsonValue> | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'attendance.delete': {
		message?: string | null;
		status?: string | null;
	};
	'attendance.deleteMany': {
		message?: string | null;
		status?: string | null;
	};
	'attendance.get': {
		data?: {
			punch_out?: {
				source?: string | null;
				punch?: string | null;
			} | null;
			punch_in?: {
				source?: string | null;
				punch?: string | null;
			} | null;
			is_break?: boolean | null;
			is_hourly_permission?: boolean | null;
			on_duty?: {
				record_id?: string | null;
			} | null;
			origin_day?: string | null;
			employee?: {
				zoho_id?: string | null;
				mail_id?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
			} | null;
			entry_id?: string | null;
			is_on_duty?: boolean | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'attendance.list':
		| {
				data?: Array<{
					punch_out?: {
						source?: string | null;
						punch?: string | null;
					} | null;
					created_time?: string | null;
					modified_time?: string | null;
					punch_in?: {
						source?: string | null;
						punch?: string | null;
					} | null;
					hourly_permission?: {
						rule_id?: string | null;
						record_id?: string | null;
						minutes?: number | null;
					} | null;
					is_break?: boolean | null;
					is_hourly_permission?: boolean | null;
					origin_day?: string | null;
					employee?: {
						zoho_id?: string | null;
						mail_id?: string | null;
						last_name?: string | null;
						id?: string | null;
						first_name?: string | null;
					} | null;
					entry_id?: string | null;
					created_by?: string | null;
					is_on_duty?: boolean | null;
				}> | null;
				message?: string | null;
				status?: string | null;
		  }
		| {
				data?: {
					'100002000000040456'?: {
						'17-Sep-2025'?: Array<{
							punch_out?: {
								source?: string | null;
								punch?: string | null;
							} | null;
							punch_in?: {
								source?: string | null;
								punch?: string | null;
							} | null;
							is_break?: boolean | null;
							is_hourly_permission?: boolean | null;
							on_duty?: {
								record_id?: string | null;
							} | null;
							origin_day?: string | null;
							employee?: {
								zoho_id?: string | null;
								mail_id?: string | null;
								last_name?: string | null;
								id?: string | null;
								first_name?: string | null;
							} | null;
							entry_id?: string | null;
							is_on_duty?: boolean | null;
						}> | null;
					} | null;
				} | null;
				message?: string | null;
				status?: string | null;
		  }
		| {
				data?: {
					'100002000000040456'?: Array<{
						punch_out?: {
							source?: string | null;
							punch?: string | null;
						} | null;
						punch_in?: {
							source?: string | null;
							punch?: string | null;
						} | null;
						is_break?: boolean | null;
						is_hourly_permission?: boolean | null;
						on_duty?: {
							record_id?: string | null;
						} | null;
						origin_day?: string | null;
						employee?: {
							zoho_id?: string | null;
							mail_id?: string | null;
							last_name?: string | null;
							id?: string | null;
							first_name?: string | null;
						} | null;
						entry_id?: string | null;
						is_on_duty?: boolean | null;
					}> | null;
				} | null;
				message?: string | null;
				status?: string | null;
		  }
		| {
				data?: Array<{
					punch_out?: {
						source?: string | null;
						punch?: string | null;
					} | null;
					created_time?: string | null;
					modified_time?: string | null;
					punch_in?: {
						source?: string | null;
						punch?: string | null;
					} | null;
					origin_day?: string | null;
					modified_by?: string | null;
					employee?: {
						zoho_id?: string | null;
						mail_id?: string | null;
						last_name?: string | null;
						id?: string | null;
						first_name?: string | null;
					} | null;
					created_by?: string | null;
				}> | null;
				message?: string | null;
				status?: string | null;
		  };
	'attendance.update': {
		message?: string | null;
		status?: string | null;
	};
	'clients.deleteMany': {
		message?: string | null;
		status?: string | null;
	};
	'clients.get': {
		data?: {
			email_id?: string | null;
			owner?: {
				employee_zoho_id?: string | null;
			} | null;
			country?: string | null;
			street_address?: string | null;
			billing_method?: string | null;
			city?: string | null;
			last_name?: string | null;
			description?: string | null;
			industry_type?: string | null;
			fax_number?: string | null;
			is_delete_allowed?: boolean | null;
			currency_code?: string | null;
			name?: string | null;
			phone_number?: string | null;
			id?: string | null;
			state?: string | null;
			postal_code?: string | null;
			mobile_number?: string | null;
			first_name?: string | null;
			company_size?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'clients.list': {
		data?: Array<{
			email_id?: string | null;
			owner?: {
				employee_zoho_id?: string | null;
			} | null;
			country?: string | null;
			street_address?: string | null;
			billing_method?: string | null;
			city?: string | null;
			last_name?: string | null;
			description?: string | null;
			industry_type?: string | null;
			fax_number?: string | null;
			currency_code?: string | null;
			name?: string | null;
			phone_number?: string | null;
			id?: string | null;
			state?: string | null;
			postal_code?: string | null;
			mobile_number?: string | null;
			first_name?: string | null;
			company_size?: string | null;
		}> | null;
		is_next_available?: boolean | null;
		message?: string | null;
		status?: string | null;
	};
	'holidays.create': {
		data?: {
			id?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'holidays.delete': {
		data?: {
			id?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'holidays.get': {
		data?: {
			holiday_id?: string | null;
			apply_location_holidays_to_shift_employees?: boolean | null;
			from_date?: string | null;
			to_date?: string | null;
			notify_via_feeds?: boolean | null;
			days?: {
				'03-Apr-2026'?: {
					session?: number | null;
					holiday_count?: number | null;
				} | null;
			} | null;
			description?: string | null;
			applicability?: {
				shifts?: Array<ZohoPeopleJsonValue> | null;
				locations?: Array<ZohoPeopleJsonValue> | null;
			} | null;
			email_reminder?: {
				is_enabled?: boolean | null;
				template?: string | null;
				lead_days?: number | null;
			} | null;
			holiday_classification?: {
				classification_name?: string | null;
				id?: string | null;
			} | null;
			is_restricted_holiday?: number | null;
			holiday_name?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'holidays.list': {
		data?: Array<{
			holiday_id?: string | null;
			apply_location_holidays_to_shift_employees?: boolean | null;
			from_date?: string | null;
			to_date?: string | null;
			days?: {
				'14-Jan-2026'?: {
					session?: number | null;
					holiday_count?: number | null;
				} | null;
				'15-Jan-2026'?: {
					session?: number | null;
					holiday_count?: number | null;
				} | null;
			} | null;
			description?: string | null;
			applicability?: {
				shifts?: Array<ZohoPeopleJsonValue> | null;
				locations?: Array<{
					name?: string | null;
					id?: string | null;
				}> | null;
			} | null;
			email_reminder?: {
				is_enabled?: boolean | null;
			} | null;
			holiday_classification?: {
				classification_name?: string | null;
				id?: string | null;
			} | null;
			is_restricted_holiday?: number | null;
			holiday_name?: string | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'holidays.update': {
		data?: {
			id?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'jobs.deleteMany': {
		message?: string | null;
		status?: string | null;
	};
	'jobs.get': {
		data?: {
			end_date?: string | null;
			owner?: {
				employee_zoho_id?: string | null;
				name?: string | null;
			} | null;
			is_active?: boolean | null;
			total_logged_hours?: string | null;
			color?: number | null;
			description?: string | null;
			assignees?: Array<{
				rate_per_hour?: number | null;
				employee_zoho_id?: string | null;
				total_logged_hours?: string | null;
				estimated_hours?: string | null;
				name?: string | null;
				id?: string | null;
			}> | null;
			project?: {
				project_managers?: Array<{
					employee_zoho_id?: string | null;
				}> | null;
				name?: string | null;
				id?: string | null;
				project_head?: string | null;
			} | null;
			job_departments?: Array<{
				name?: string | null;
				id?: string | null;
			}> | null;
			is_delete_allowed?: boolean | null;
			rate_per_hour?: number | null;
			billable_status?: string | null;
			name?: string | null;
			estimated_hours?: string | null;
			client?: {
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			status?: string | null;
			start_date?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'jobs.list': {
		data?: Array<{
			end_date?: string | null;
			owner?: {
				employee_zoho_id?: string | null;
				name?: string | null;
			} | null;
			users_count?: number | null;
			is_active?: boolean | null;
			total_logged_hours?: string | null;
			color?: number | null;
			description?: string | null;
			project?: {
				project_managers?: Array<{
					employee_zoho_id?: string | null;
				}> | null;
				name?: string | null;
				id?: string | null;
				project_head?: string | null;
			} | null;
			is_delete_allowed?: boolean | null;
			rate_per_hour?: number | null;
			billable_status?: string | null;
			name?: string | null;
			estimated_hours?: string | null;
			client?: {
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			status?: string | null;
			start_date?: string | null;
		}> | null;
		is_next_available?: boolean | null;
		message?: string | null;
		status?: string | null;
	};
	'jobs.updateStatus': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaveGrants.cancel': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaveGrants.create': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaveGrants.delete': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaveGrants.get': {
		data?: {
			created_time?: string | null;
			grant_count?: number | null;
			modified_time?: string | null;
			leave_type?: {
				name?: string | null;
				id?: string | null;
				day?: boolean | null;
			} | null;
			approval_status?: string | null;
			grant_id?: string | null;
			modified_by?: {
				record_id?: number | null;
				name?: string | null;
				photo?: string | null;
			} | null;
			effective_from_date?: string | null;
			employee?: {
				record_id?: string | null;
				name?: string | null;
				id?: string | null;
			} | null;
			created_by?: {
				record_id?: number | null;
				name?: string | null;
				photo?: string | null;
			} | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaveGrants.list': {
		data?: Array<{
			grant_count?: number | null;
			leave_type?: {
				name?: string | null;
				id?: string | null;
				day?: boolean | null;
			} | null;
			approval_status?: string | null;
			grant_id?: string | null;
			effective_from_date?: string | null;
			employee?: {
				zoho_id?: string | null;
				name?: string | null;
				id?: string | null;
				avatar?: string | null;
			} | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'leaveGrants.update': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaves.cancel': {
		data?: {
			id?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaves.create': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaves.delete': {
		data?: {
			id?: number | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaves.get': {
		data?: {
			created_time?: string | null;
			modified_time?: string | null;
			from_date?: string | null;
			to_date?: string | null;
			date_of_request?: string | null;
			leave_type?: {
				unit?: string | null;
				name?: string | null;
				id?: number | null;
				type?: string | null;
			} | null;
			approval_status?: string | null;
			days?: {
				'01-Oct-2025'?: {
					leave_count?: string | null;
					start_time?: string | null;
					end_time?: string | null;
				} | null;
			} | null;
			leave_id?: number | null;
			employee?: {
				zoho_id?: number | null;
				name?: string | null;
				avatar?: string | null;
				id?: string | null;
			} | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'leaves.list': {
		data?: Array<{
			from_date?: string | null;
			to_date?: string | null;
			date_of_request?: string | null;
			leave_type?: {
				unit?: string | null;
				name?: string | null;
				id?: number | null;
				type?: string | null;
			} | null;
			approval_status?: string | null;
			days?: {
				'05-Sep-2025'?: {
					leave_count?: string | null;
					start_time?: string | null;
					end_time?: string | null;
				} | null;
			} | null;
			leave_id?: number | null;
			employee?: {
				zoho_id?: number | null;
				name?: string | null;
				avatar?: string | null;
				id?: string | null;
			} | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'leaves.update': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'projects.deleteMany': {
		message?: string | null;
		status?: string | null;
	};
	'projects.get': {
		data?: {
			owner?: {
				employee_zoho_id?: string | null;
				name?: string | null;
			} | null;
			users_count?: number | null;
			cost?: number | null;
			project_users?: Array<{
				rate_per_hour?: number | null;
				employee_zoho_id?: string | null;
				name?: string | null;
				id?: string | null;
			}> | null;
			is_delete_allowed?: boolean | null;
			project_managers?: Array<{
				rate_per_hour?: number | null;
				employee_zoho_id?: string | null;
				name?: string | null;
				id?: string | null;
			}> | null;
			project_departments?: Array<{
				name?: string | null;
				id?: string | null;
			}> | null;
			name?: string | null;
			client?: {
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			project_head?: {
				rate_per_hour?: number | null;
				employee_zoho_id?: string | null;
				name?: string | null;
				id?: string | null;
			} | null;
			jobs_count?: number | null;
			status?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'projects.list': {
		data?: Array<{
			owner?: {
				employee_zoho_id?: string | null;
				name?: string | null;
			} | null;
			users_count?: number | null;
			project_managers?: Array<{
				rate_per_hour?: number | null;
				employee_zoho_id?: string | null;
				name?: string | null;
				id?: string | null;
			}> | null;
			cost?: number | null;
			name?: string | null;
			client?: {
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			is_delete_allowed?: boolean | null;
			project_head?: {
				rate_per_hour?: number | null;
				employee_zoho_id?: string | null;
				name?: string | null;
				id?: string | null;
			} | null;
			jobs_count?: number | null;
			status?: string | null;
		}> | null;
		is_next_available?: boolean | null;
		message?: string | null;
		status?: string | null;
	};
	'projects.updateStatus': {
		data?: {
			id?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'shiftMappings.create':
		| {
				data?: {
					employee_zoho_id?: number | null;
					conflict_list?: Array<{
						from_date?: string | null;
						to_date?: string | null;
						shift_id?: string | null;
						is_modified?: boolean | null;
					}> | null;
					new_list?: Array<{
						is_added?: boolean | null;
						is_input_interval?: boolean | null;
						from_date?: string | null;
						to_date?: string | null;
						shift_id?: string | null;
					}> | null;
					employee?: {
						mail_id?: string | null;
						name?: string | null;
						photo?: string | null;
						id?: string | null;
						zuid?: number | null;
					} | null;
				} | null;
				message?: string | null;
				status?: string | null;
		  }
		| {
				data?: {
					msg?: string | null;
				} | null;
				message?: string | null;
				status?: string | null;
		  };
	'shiftMappings.delete': {
		data?: {
			msg?: string | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
	'shiftMappings.get': {
		data?: Array<{
			mapping?: Array<{
				from_date?: string | null;
				to_date?: string | null;
				map_id?: string | null;
				shift?: {
					start_time?: string | null;
					color?: string | null;
					name?: string | null;
					end_time?: string | null;
					id?: string | null;
				} | null;
				mapped_time?: string | null;
				mapped_by?: string | null;
			}> | null;
			employee?: {
				zoho_id?: string | null;
				mail_id?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
			} | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'shiftMappings.list': {
		data?: Array<{
			mapping?: Array<{
				from_date?: string | null;
				to_date?: string | null;
				map_id?: string | null;
				shift?: {
					start_time?: string | null;
					color?: string | null;
					name?: string | null;
					end_time?: string | null;
					id?: string | null;
				} | null;
				mapped_time?: string | null;
				mapped_by?: string | null;
			}> | null;
			employee?: {
				zoho_id?: string | null;
				mail_id?: string | null;
				last_name?: string | null;
				id?: string | null;
				first_name?: string | null;
			} | null;
		}> | null;
		message?: string | null;
		status?: string | null;
	};
	'shifts.listSchedules': {
		data?: {
			'01-Sep-2025'?: {
				start_time?: string | null;
				color?: string | null;
				name?: string | null;
				end_time?: string | null;
				id?: string | null;
			} | null;
			'02-Sep-2025'?: {
				start_time?: string | null;
				color?: string | null;
				name?: string | null;
				end_time?: string | null;
				id?: string | null;
			} | null;
		} | null;
		message?: string | null;
		status?: string | null;
	};
};
